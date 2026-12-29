#!/usr/bin/env node

/**
 * Prüft, dass die englische Fassung von Doku und Blog mit der deutschen Schritt hält.
 *
 * Ohne Argumente (Teil von `pnpm run lint`): Jede deutsche Datei hat eine englische und umgekehrt,
 * und beide haben dieselbe Struktur (Überschriftenebenen, Code-Blöcke, Bilder, Komponenten).
 *
 * Mit `--changed-since <ref>` (Workflow `translations.yml`): Jede seit `<ref>` geänderte deutsche
 * Datei wurde auch auf Englisch geändert. Änderungen nur an der englischen Fassung sind erlaubt.
 *
 * Ob die Übersetzung inhaltlich stimmt, kann das Skript nicht erkennen – das bleibt Teil des Reviews.
 */

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { blankCodeBlocks, walk } = require('./utils/markdown');

const ROOT = path.join(__dirname, '..');
const EXTENSIONS = /\.mdx?$/;
const PAIRS = [
	{ de: 'docs', en: 'i18n/en/docusaurus-plugin-content-docs/current' },
	{ de: 'blog', en: 'i18n/en/docusaurus-plugin-content-blog' },
];

/** Interne Dateien, die nicht veröffentlicht und daher nicht übersetzt werden. */
const UNTRANSLATED = ['docs/30-components/_STRUCTURE.md'];

/**
 * @param {string} file
 * @param {'de' | 'en'} from
 * @param {'de' | 'en'} to
 * @returns {string | null} Pfad des Gegenstücks oder `null`, wenn die Datei keines braucht
 */
function counterpart(file, from, to) {
	if (!EXTENSIONS.test(file) || UNTRANSLATED.includes(file)) return null;
	const pair = PAIRS.find((entry) => file.startsWith(`${entry[from]}/`));
	return pair ? pair[to] + file.slice(pair[from].length) : null;
}

/** @param {string} file */
const exists = (file) => fs.existsSync(path.join(ROOT, file));

/** @param {string} dir */
const listFiles = (dir) =>
	[...walk(path.join(ROOT, dir), EXTENSIONS)].map((file) => path.relative(ROOT, file).split(path.sep).join('/')).sort();

/** @param {string} file */
function readStructure(file) {
	const { lines, codeBlocks } = blankCodeBlocks(fs.readFileSync(path.join(ROOT, file), 'utf8').split(/\r?\n/));
	// Inline-Code ausnehmen: Platzhalter wie `<Fehlermeldung>` sind keine Komponenten.
	const text = lines.join('\n').replace(/(`+)[^`]+\1/g, '');
	/** @type {{ level: number, line: number, text: string }[]} */
	const headings = [];
	lines.forEach((line, index) => {
		const match = /^(#{1,6})\s/.exec(line);
		if (match) headings.push({ level: match[1].length, line: index + 1, text: line.trim() });
	});
	return {
		headings,
		counts: {
			'Code-Blöcke': codeBlocks,
			Bilder: (text.match(/!\[/g) || []).length,
		},
		components: (text.match(/<[A-Z]\w*/g) || []).map((tag) => tag.slice(1)),
	};
}

/**
 * @param {string} de
 * @param {string} en
 * @returns {string[]}
 */
function compareStructure(de, en) {
	const a = readStructure(de);
	const b = readStructure(en);
	const problems = [];

	const length = Math.max(a.headings.length, b.headings.length);
	for (let i = 0; i < length; i++) {
		const left = a.headings[i];
		const right = b.headings[i];
		if (left?.level === right?.level) continue;
		// Nur die erste Abweichung nennen, alle weiteren sind meist Folgefehler.
		const describe = (heading) => (heading ? `"${heading.text}" (Zeile ${heading.line})` : 'keine weitere Überschrift');
		problems.push(`Überschriften weichen ab – deutsch: ${describe(left)}, englisch: ${describe(right)}`);
		break;
	}
	for (const [name, count] of Object.entries(a.counts)) {
		if (count !== b.counts[name]) problems.push(`${name}: deutsch ${count}, englisch ${b.counts[name]}`);
	}
	const index = a.components.findIndex((component, i) => component !== b.components[i]);
	if (index !== -1 || a.components.length !== b.components.length) {
		const position = index === -1 ? a.components.length : index;
		const describe = (component) => (component ? `<${component}>` : 'keine weitere');
		problems.push(
			`Komponenten weichen ab (Nr. ${position + 1}) – deutsch: ${describe(a.components[position])}, ` +
				`englisch: ${describe(b.components[position])}`
		);
	}
	return problems;
}

function checkStructure() {
	const errors = [];
	for (const pair of PAIRS) {
		for (const de of listFiles(pair.de)) {
			const en = counterpart(de, 'de', 'en');
			if (!en) continue;
			if (!exists(en)) errors.push(`${de}: englische Fassung fehlt (${en})`);
			else compareStructure(de, en).forEach((problem) => errors.push(`${en}: ${problem}`));
		}
		for (const en of listFiles(pair.en)) {
			const de = counterpart(en, 'en', 'de');
			if (de && !exists(de)) errors.push(`${en}: deutsche Fassung fehlt (${de})`);
		}
	}
	return errors;
}

/** @param {string} ref */
function checkChanges(ref) {
	// Ohne Rename-Erkennung erscheint eine Umbenennung als alter und neuer Pfad; beide brauchen ein Gegenstück.
	// `-z` liefert Pfade mit Umlauten unmaskiert. `...` vergleicht mit der Abzweigung, damit spätere
	// Commits auf dem Zielbranch nicht als eigene Änderungen zählen.
	const output = execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', `${ref}...HEAD`], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	const changed = new Set(output.split('\0').filter(Boolean));
	const errors = [];
	for (const de of changed) {
		const en = counterpart(de, 'de', 'en');
		if (!en || changed.has(en)) continue;
		// Eine gelöschte Seite ohne englische Fassung ist bereits konsistent.
		if (!exists(de) && !exists(en)) continue;
		errors.push(`${de}: ${exists(de) ? 'geändert' : 'gelöscht'}, englische Fassung aber nicht (${en})`);
	}
	return errors;
}

const args = process.argv.slice(2);
if (args.length > 0 && (args.length !== 2 || args[0] !== '--changed-since' || args[1].startsWith('-'))) {
	console.error('Aufruf: node scripts/check.translations.js [--changed-since <ref>]');
	process.exit(2);
}

const errors = args.length > 0 ? checkChanges(args[1]) : checkStructure();
if (errors.length > 0) {
	console.error(errors.join('\n'));
	console.error(`\nÜbersetzungen: ${errors.length} Problem(e) gefunden. Bitte die englische Fassung nachziehen.`);
	if (args.length > 0) {
		console.error(
			'Braucht die Änderung keine Übersetzung (z. B. Tippfehler), das PR-Label "no-translation-needed" setzen.'
		);
	}
	process.exit(1);
}
console.log('Übersetzungen: OK');
