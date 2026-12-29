const fs = require('fs');
const path = require('path');

/**
 * Liefert rekursiv alle Dateien eines Ordners, deren Name auf das Muster passt.
 * @param {string} dir
 * @param {RegExp} pattern
 * @returns {Generator<string>}
 */
function* walk(dir, pattern) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name !== 'node_modules') yield* walk(full, pattern);
		} else if (pattern.test(entry.name)) {
			yield full;
		}
	}
}

/**
 * Leert die Zeilen von Code-Blöcken, ohne die Zeilennummern zu verschieben, und zählt die Blöcke.
 * Ein Block endet erst an einem Zaun aus demselben Zeichen mit mindestens gleicher Länge
 * (CommonMark), auch in Zitaten.
 * @param {string[]} lines
 * @returns {{ lines: string[], codeBlocks: number }}
 */
function blankCodeBlocks(lines) {
	/** @type {string | null} */
	let fence = null;
	let codeBlocks = 0;
	const blanked = lines.map((line) => {
		const match = /^(?:\s*>)*\s*(`{3,}|~{3,})(.*)$/.exec(line);
		if (fence === null) {
			if (match) {
				fence = match[1];
				codeBlocks++;
			}
			return fence === null ? line : '';
		}
		const closes = match && match[1][0] === fence[0] && match[1].length >= fence.length && match[2].trim() === '';
		if (closes) fence = null;
		return '';
	});
	return { lines: blanked, codeBlocks };
}

module.exports = { blankCodeBlocks, walk };
