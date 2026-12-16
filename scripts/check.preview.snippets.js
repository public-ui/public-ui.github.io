#!/usr/bin/env node

/**
 * Prüft, dass die Quellcode-Snippets der Previews kompilieren.
 *
 * Die Previews erzeugen ihren Quellcode-Bereich zur Laufzeit aus den aktuellen Properties (siehe
 * `generateSourceCode` in `src/components/previews/Preview.tsx` und die `sourceFormatter` der einzelnen
 * Previews). Docusaurus rendert die Seiten beim Build vor, die Snippets stehen daher im Zustand beim Laden der
 * Seite im HTML unter `build/`. Das Skript liest sie dort aus und prüft jedes Snippet mit dem TypeScript-Compiler
 * als React-Code gegen die Typen von `@public-ui/react-v19` – so, wie es in einer Anwendung eingefügt würde.
 *
 * Voraussetzung ist ein vorheriges `pnpm run build`.
 *
 * Ausnahmen stehen mit Begründung in `scripts/check.preview.snippets.exceptions.js`. Eine Ausnahme, die auf kein
 * fehlerhaftes Snippet mehr passt, ist selbst ein Fehler, damit die Liste nicht veraltet.
 */

const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const exceptions = require('./check.preview.snippets.exceptions');

const ROOT = path.join(__dirname, '..');
const BUILD_DIR = path.join(ROOT, 'build');
/** Virtuelles Verzeichnis für die Snippet-Dateien. Es liegt im Projekt, damit die Module aufgelöst werden. */
const SNIPPET_DIR = path.join(ROOT, '.preview-snippets');
const CODE_PATTERN = /<code class="hljs">([\s\S]*?)<\/code>/g;
const COMPONENT_PATTERN = /<(Kol[A-Za-z0-9]+)\b/g;
/** Platzhalter, den `hiddenPropsInCode` für bewusst ausgelassene Werte ausgibt: `_data={...}`. */
const HIDDEN_VALUE_PATTERN = /=\{\.\.\.\}/g;
const PREVIEW_TAG_PATTERN = /<[A-Za-z][A-Za-z0-9]*Preview\b/g;
const COMPONENT_DOCS = {
	de: path.join(ROOT, 'docs', '30-components'),
	en: path.join(ROOT, 'i18n', 'en', 'docusaurus-plugin-content-docs', 'current', '30-components'),
};

const COMPILER_OPTIONS = {
	target: ts.ScriptTarget.ES2020,
	module: ts.ModuleKind.ESNext,
	moduleResolution: ts.ModuleResolutionKind.Bundler,
	jsx: ts.JsxEmit.ReactJSX,
	lib: ['lib.es2020.d.ts', 'lib.dom.d.ts'],
	types: [],
	strict: true,
	skipLibCheck: true,
	noEmit: true,
	allowSyntheticDefaultImports: true,
	esModuleInterop: true,
};

function decodeEntities(text) {
	return text
		.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&');
}

function findHtmlFiles(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = path.join(dir, entry.name);
		if (entry.isDirectory()) return findHtmlFiles(entryPath);
		return entry.name.endsWith('.html') ? [entryPath] : [];
	});
}

/** `build/en/docs/components/spin.html` → `{ locale: 'en', page: '/docs/components/spin' }` */
function toPage(file) {
	const route = `/${path.relative(BUILD_DIR, file).split(path.sep).join('/')}`
		.replace(/\.html$/, '')
		.replace(/\/index$/, '');
	const match = /^\/(en)(\/.*)?$/.exec(route);
	return match ? { locale: match[1], page: match[2] || '/' } : { locale: 'de', page: route || '/' };
}

/** Sammelt alle Snippets und fasst gleiche Snippets (z. B. mehrfach gerenderte) zusammen. */
function collectSnippets() {
	const snippets = new Map();
	for (const file of findHtmlFiles(BUILD_DIR)) {
		const html = fs.readFileSync(file, 'utf-8');
		const { locale, page } = toPage(file);
		let index = 0;
		for (const match of html.matchAll(CODE_PATTERN)) {
			index++;
			const code = decodeEntities(match[1].replace(/<[^>]+>/g, '')).trim();
			if (!code) continue;
			const location = { locale, page, index };
			if (snippets.has(code)) {
				snippets.get(code).locations.push(location);
			} else {
				snippets.set(code, { code, locations: [location] });
			}
		}
	}
	return [...snippets.values()];
}

/** Baut aus einem Snippet ein TSX-Modul. Mehrere Wurzelelemente (z. B. `<style>` plus Komponente) sind erlaubt. */
function toModule(code) {
	const components = [...new Set([...code.matchAll(COMPONENT_PATTERN)].map((match) => match[1]))].sort();
	const header = [
		`import { ${components.join(', ')} } from '@public-ui/react-v19';`,
		'declare const HIDDEN_VALUE: any;',
		'export const Snippet = () => (',
		'<>',
	];
	const body = code.replace(HIDDEN_VALUE_PATTERN, '={HIDDEN_VALUE}');
	return { source: `${header.join('\n')}\n${body}\n</>\n);\n`, headerLines: header.length, components };
}

function typeCheck(snippets) {
	const files = new Map();
	snippets.forEach((snippet, i) => {
		const fileName = path.join(SNIPPET_DIR, `snippet-${i}.tsx`);
		const module = toModule(snippet.code);
		Object.assign(snippet, { fileName, ...module });
		files.set(fileName, module.source);
	});

	const host = ts.createCompilerHost(COMPILER_OPTIONS);
	const { fileExists, readFile, getSourceFile } = host;
	host.fileExists = (fileName) => files.has(fileName) || fileExists.call(host, fileName);
	host.readFile = (fileName) => files.get(fileName) ?? readFile.call(host, fileName);
	host.getSourceFile = (fileName, languageVersion, ...rest) =>
		files.has(fileName)
			? ts.createSourceFile(fileName, files.get(fileName), languageVersion, true, ts.ScriptKind.TSX)
			: getSourceFile.call(host, fileName, languageVersion, ...rest);

	const program = ts.createProgram([...files.keys()], COMPILER_OPTIONS, host);
	const diagnostics = ts.getPreEmitDiagnostics(program);

	for (const snippet of snippets) {
		snippet.errors = diagnostics
			.filter((diagnostic) => diagnostic.file?.fileName === snippet.fileName)
			.map((diagnostic) => {
				// Der Build fasst Zeilenumbrüche zusammen, Zeilennummern helfen daher nicht. Gezeigt wird die Fehlerstelle.
				const { text } = diagnostic.file;
				const lineStart = text.lastIndexOf('\n', diagnostic.start - 1) + 1;
				const lineEnd = text.indexOf('\n', diagnostic.start);
				const from = Math.max(lineStart, diagnostic.start - 40);
				const to = Math.min(lineEnd === -1 ? text.length : lineEnd, diagnostic.start + 80);
				const excerpt = `${from > lineStart ? '…' : ''}${text.slice(from, to).trim()}${to < lineEnd ? '…' : ''}`;
				return {
					code: `TS${diagnostic.code}`,
					message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n      '),
					excerpt,
				};
			});
	}

	// Fehler, die keiner Snippet-Datei zugeordnet sind (z. B. eine nicht auflösbare Typdefinition), betreffen alle.
	return diagnostics
		.filter((diagnostic) => !diagnostic.file || !files.has(diagnostic.file.fileName))
		.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
}

/**
 * Ordnet ein Snippet der Preview in der MDX-Datei zu (`datei:zeile`). Das gelingt nur für Komponentenseiten und
 * setzt voraus, dass jede Preview genau einen Quellcode-Bereich rendert. Sonst bleibt es bei `seite #n`.
 */
function findSource({ locale, page, index }) {
	const slug = /^\/docs\/components\/([^/]+)$/.exec(page)?.[1];
	const file = slug && path.join(COMPONENT_DOCS[locale] ?? '', `${slug}.mdx`);
	if (!file || !fs.existsSync(file)) return null;
	const source = fs.readFileSync(file, 'utf-8');
	const match = [...source.matchAll(PREVIEW_TAG_PATTERN)][index - 1];
	if (!match) return null;
	return `${path.relative(ROOT, file)}:${source.slice(0, match.index).split('\n').length}`;
}

function matchesException(exception, snippet, location) {
	if (exception.page !== location.page) return false;
	if (exception.locale && exception.locale !== location.locale) return false;
	if (exception.component && !snippet.components.includes(exception.component)) return false;
	if (exception.contains && !snippet.code.includes(exception.contains)) return false;
	return true;
}

function validateExceptions() {
	return exceptions.flatMap((exception, i) => {
		const problems = [];
		if (typeof exception.page !== 'string' || !exception.page.startsWith('/')) {
			problems.push(`Ausnahme #${i + 1}: "page" fehlt oder beginnt nicht mit "/".`);
		}
		if (typeof exception.reason !== 'string' || exception.reason.trim().length < 10) {
			problems.push(`Ausnahme #${i + 1} (${exception.page}): "reason" fehlt oder ist zu kurz.`);
		}
		return problems;
	});
}

function main() {
	if (!fs.existsSync(BUILD_DIR)) {
		console.error('Preview-Snippets: "build/" fehlt. Zuerst "pnpm run build" ausführen.');
		process.exit(1);
	}

	const problems = validateExceptions();
	const snippets = collectSnippets();
	if (snippets.length === 0) {
		problems.push('Keine Snippets gefunden. Hat sich das Markup des Quellcode-Bereichs in Preview.tsx geändert?');
	}

	const globalErrors = snippets.length > 0 ? typeCheck(snippets) : [];
	globalErrors.forEach((error) => problems.push(`TypeScript: ${error}`));

	const usedExceptions = new Set();
	const failures = [];
	for (const snippet of snippets.filter((entry) => entry.errors.length > 0)) {
		const unexcused = snippet.locations.filter((location) => {
			const exception = exceptions.find((entry) => matchesException(entry, snippet, location));
			if (exception) usedExceptions.add(exception);
			return !exception;
		});
		if (unexcused.length > 0) failures.push({ snippet, locations: unexcused });
	}

	exceptions
		.filter((exception) => !usedExceptions.has(exception))
		.forEach((exception) =>
			problems.push(
				`Ausnahme für ${exception.page}${exception.component ? ` (${exception.component})` : ''} passt auf kein ` +
					'fehlerhaftes Snippet mehr und kann entfernt werden.'
			)
		);

	const locationCount = snippets.reduce((sum, snippet) => sum + snippet.locations.length, 0);

	if (failures.length > 0 || problems.length > 0) {
		if (failures.length > 0) {
			console.error(`Preview-Snippets: ${failures.length} fehlerhafte(s) Snippet(s).\n`);
			for (const { snippet, locations } of failures) {
				console.error(`  ${snippet.components.join(', ') || '(ohne KoliBri-Komponente)'}`);
				for (const location of locations) {
					const route = `${location.locale === 'de' ? '' : `/${location.locale}`}${location.page}`;
					const source = findSource(location);
					console.error(`    ${route} (Quellcode-Bereich ${location.index})${source ? ` – ${source}` : ''}`);
				}
				for (const error of snippet.errors) {
					console.error(`    ${error.code}: ${error.message}`);
					console.error(`      > ${error.excerpt}`);
				}
				console.error('');
			}
		}
		problems.forEach((problem) => console.error(`  ${problem}`));
		console.error(
			'\nSnippets werden in src/components/previews/ erzeugt. Begründete Ausnahmen gehören nach ' +
				'scripts/check.preview.snippets.exceptions.js.'
		);
		process.exit(1);
	}

	console.log(
		`Preview-Snippets: ${snippets.length} unterschiedliche Snippets an ${locationCount} Stellen kompilieren` +
			(usedExceptions.size > 0 ? ` (${usedExceptions.size} begründete Ausnahme(n)).` : '.')
	);
}

main();
