/**
 * Ausnahmen für `scripts/check.preview.snippets.js`.
 *
 * Jede Ausnahme nimmt fehlerhafte Snippets einer Seite von der Prüfung aus. Pflicht sind:
 *
 * - `page`      – Route der Seite ohne Sprachpräfix, z. B. `/docs/components/spin`. Gilt für alle Sprachen.
 * - `reason`    – Warum das Snippet nicht kompilieren muss oder kann.
 *
 * Optional, um die Ausnahme einzugrenzen:
 *
 * - `locale`    – `de` oder `en`
 * - `component` – Name der KoliBri-Komponente im Snippet, z. B. `KolSpin`
 * - `contains`  – Text, der im Snippet vorkommen muss, z. B. `<style>`
 *
 * Eine Ausnahme, die auf kein fehlerhaftes Snippet mehr passt, lässt die Prüfung fehlschlagen und muss entfernt
 * werden.
 *
 * @type {{ page: string; reason: string; locale?: 'de' | 'en'; component?: string; contains?: string }[]}
 */
module.exports = [
	{
		page: '/docs/components/table-stateful',
		component: 'KolTableStateful',
		contains: '"render": (_el, _cell, row)',
		reason:
			'KoliBri typisiert die Zeile in render als freies Generic (KoliBriTableRender = <T>(…, tupel: T, …)). ' +
			'Auf ihre Felder lässt sich in TypeScript nur mit Cast zugreifen, und in MDX (JavaScript) ist kein Cast möglich.',
	},
	{
		page: '/docs/components/table-stateless',
		component: 'KolTableStateless',
		contains: '"render": (_el, _cell, row)',
		reason:
			'KoliBri typisiert die Zeile in render als freies Generic (KoliBriTableRender = <T>(…, tupel: T, …)). ' +
			'Auf ihre Felder lässt sich in TypeScript nur mit Cast zugreifen, und in MDX (JavaScript) ist kein Cast möglich.',
	},
];
