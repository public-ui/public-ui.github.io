#!/usr/bin/env node

/**
 * Prüft, dass Links in Doku und Blog die baseUrl der Version und das Sprachpräfix respektieren.
 *
 * Hintergrund: Jede KoliBri-Major wird in einen eigenen Ordner deployt (`/`, `/v5/`, `/v4/`, siehe
 * `version.config.js`), die englische Fassung zusätzlich unter `en/`. Docusaurus schreibt nur
 * Markdown-Links und `<Link>` um, nicht aber `_href` von KoliBri-Komponenten. Ein root-absolutes
 * `_href="/docs/…"` führt daher in `/v5/` auf eine andere Major und auf englischen Seiten auf die
 * deutsche Fassung. Für `src`/`_src` von Bildern gilt dasselbe. Ebenso darf die Sample-App nicht fest verlinkt werden, da sie je Major unter
 * einer anderen URL liegt (`sampleAppUrl`).
 *
 * Erlaubt sind Markdown-Links (`[Text](/docs/…)`), `<InternalLink to="…" />` und
 * `<SampleAppLink route="…" />`. Code-Blöcke werden ausgelassen – dort stehen Beispiel-URLs
 * einer Anwendung, keine Links dieser Doku.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIRS = ['blog', 'docs', 'i18n', 'src'];
const EXTENSIONS = /\.(md|mdx|tsx?|jsx?)$/;

const RULES = [
	{
		pattern: /_href\s*=\s*\{?\s*["'`]\/(?!\/)/g,
		message: 'root-absolutes _href – Markdown-Link oder <InternalLink to="…" /> verwenden',
	},
	{
		pattern: /(?:\b|_)src(?:set)?\s*=\s*\{?\s*["'`]\/(?!\/)/g,
		message: 'root-absoluter Bildpfad – Markdown-Bild (`![Alt](/assets/…)`) oder useBaseUrl verwenden',
	},
	{
		pattern: /https:\/\/[a-z0-9-]+--kolibri-public-ui\.netlify\.app/g,
		message: 'fest verlinkte Sample-App – <SampleAppLink route="…" /> oder useDocsVersion().sampleAppUrl verwenden',
	},
];

/** @param {string} dir */
function* walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name !== 'node_modules') yield* walk(full);
		} else if (EXTENSIONS.test(entry.name)) {
			yield full;
		}
	}
}

/**
 * Leert die Zeilen von Code-Blöcken, ohne die Zeilennummern zu verschieben. Ein Block endet erst
 * an einem Zaun aus demselben Zeichen mit mindestens gleicher Länge (CommonMark), auch in Zitaten.
 * @param {string[]} lines
 * @returns {string[]}
 */
function blankCodeBlocks(lines) {
	/** @type {string | null} */
	let fence = null;
	return lines.map((line) => {
		const match = /^(?:\s*>)*\s*(`{3,}|~{3,})(.*)$/.exec(line);
		if (fence === null) {
			if (match) fence = match[1];
			return fence === null ? line : '';
		}
		const closes = match && match[1][0] === fence[0] && match[1].length >= fence.length && match[2].trim() === '';
		if (closes) fence = null;
		return '';
	});
}

const errors = [];
for (const dir of DIRS) {
	for (const file of walk(path.join(ROOT, dir))) {
		let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
		if (/\.mdx?$/.test(file)) lines = blankCodeBlocks(lines);
		// Über den ganzen Text suchen, damit auch `_href=` mit dem Wert in der nächsten Zeile auffällt.
		const text = lines.join('\n');
		for (const rule of RULES) {
			for (const match of text.matchAll(rule.pattern)) {
				const line = text.slice(0, match.index).split('\n').length;
				errors.push(`${path.relative(ROOT, file).split(path.sep).join('/')}:${line}: ${rule.message}`);
			}
		}
	}
}

if (errors.length > 0) {
	console.error(errors.join('\n'));
	console.error(`\n${errors.length} Link(s) ignorieren die baseUrl der Version.`);
	process.exit(1);
}
console.log('Interne Links: OK');
