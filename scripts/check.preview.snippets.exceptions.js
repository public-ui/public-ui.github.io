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
		page: '/docs/components/popover-button',
		contains: "style='",
		reason:
			'Offen: Der Slot-Inhalt ist HTML mit style-Attributen als Zeichenkette. In React muss style ein Objekt ' +
			'sein, das Snippet lässt sich so nicht übernehmen.',
	},
	{
		page: '/docs/components/table-stateful',
		component: 'KolTableStateful',
		contains: '"type": "action"',
		reason:
			'Offen: Die Preview serialisiert _headers mit JSON.stringify, dabei fällt die Funktion "actions" der ' +
			'Aktionsspalte weg.',
	},
	{
		page: '/docs/components/table-stateless',
		component: 'KolTableStateless',
		contains: '"type": "action"',
		reason:
			'Offen: Die Typen von KolTableStateless kennen "type" (Spezialspalten action/state) in den Kopfzellen ' +
			'nicht. Zu klären ist, ob die Doku oder die Typen falsch sind.',
	},
];
