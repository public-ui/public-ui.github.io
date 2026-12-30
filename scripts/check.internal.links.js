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
const { blankCodeBlocks, walk } = require('./utils/markdown');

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

const errors = [];
for (const dir of DIRS) {
	for (const file of walk(path.join(ROOT, dir), EXTENSIONS)) {
		let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
		if (/\.mdx?$/.test(file)) lines = blankCodeBlocks(lines).lines;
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
