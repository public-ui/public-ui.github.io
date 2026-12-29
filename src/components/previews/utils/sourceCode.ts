/**
 * Hilfsfunktionen für den Quellcode-Bereich der Previews. Das Snippet ist React-Code und muss sich so in eine
 * Anwendung übernehmen lassen; `scripts/check.preview.snippets.js` prüft das im CI.
 */

const FUNCTION_PLACEHOLDER = /"__PREVIEW_FUNCTION_(\d+)__"/g;
/** Methodenkurzschreibweise (`actions(row) { … }`) ist als Wert kein gültiger Ausdruck. */
const METHOD_SHORTHAND = /^(?!function\b|async\b)[A-Za-z_$][\w$]*\s*\(/;

/**
 * Wie `JSON.stringify`, übernimmt aber Funktionen mit ihrem Quelltext. `JSON.stringify` ließe sie weg, z. B.
 * `render` und `actions` in den Kopfzellen einer Tabelle, und das Snippet wäre unvollständig.
 */
export const stringifyValue = (value: unknown, indent = 3): string => {
	const functions: string[] = [];
	const json = JSON.stringify(
		value,
		(_key, entry: unknown) => {
			if (typeof entry !== 'function') return entry;
			const source = (entry as (...args: unknown[]) => unknown).toString();
			functions.push(METHOD_SHORTHAND.test(source) ? `function ${source}` : source);
			return `__PREVIEW_FUNCTION_${functions.length - 1}__`;
		},
		indent
	);
	return json.replace(FUNCTION_PLACEHOLDER, (_match, index: string) => functions[Number(index)]);
};

const toCamelCase = (property: string): string =>
	property.startsWith('--')
		? `'${property}'`
		: property.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());

const toStyleObject = (declarations: string): string => {
	const entries = declarations
		.split(';')
		.map((declaration) => declaration.split(':'))
		.filter(([property, ...value]) => property.trim() && value.join(':').trim())
		.map(([property, ...value]) => `${toCamelCase(property.trim())}: '${value.join(':').trim().replace(/'/g, "\\'")}'`);
	return `{{ ${entries.join(', ')} }}`;
};

/**
 * Slot-Inhalte sind HTML-Zeichenketten, im Snippet stehen sie aber als Kinder eines JSX-Elements. Wandelt die
 * Attribute um, die in React anders heißen oder einen anderen Typ haben: `style` als Zeichenkette wird zum Objekt,
 * `class` zu `className`.
 */
export const htmlToJsx = (html: string): string =>
	html
		.replace(
			/(<[a-zA-Z][^>]*?\s)style=(["'])(.*?)\2/g,
			(_match, before: string, _quote, declarations: string) => `${before}style=${toStyleObject(declarations)}`
		)
		.replace(/(<[a-zA-Z][^>]*?\s)class=/g, '$1className=');
