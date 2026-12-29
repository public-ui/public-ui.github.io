import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import i18n from '@generated/i18n';
import { bootstrap } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';

/*
 * Icon-Fonts auf Dokumentebene. Die Glyph-Klassen bringt das Theme in jedes Shadow-DOM mit,
 * die `@font-face`-Regeln müssen aber im Dokument stehen (KoliBri 5: Font Awesome ist eine
 * Peer-Dependency von `@public-ui/theme-default`, KolIcons kommt mit `@public-ui/components`).
 */
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@public-ui/components/assets/kolicons/style.css';

/*
 * Das Theme muss registriert sein, bevor die erste KoliBri-Komponente gestylt wird: Die
 * React-Komponenten definieren ihr Element beim ersten Rendern, und Elemente, die vor der
 * Registrierung gestylt wurden, übernehmen das Theme nicht nachträglich. Client-Module laufen vor
 * der Hydration. Die übrigen Elemente definiert `Root` nach der Hydration (`defineKolibriElements`).
 */
if (ExecutionEnvironment.canUseDOM) {
	// Ohne Angabe verwendet KoliBri für seine eigenen Texte (z. B. „Einträge 1 bis 5 von 100“) immer Deutsch.
	bootstrap(DEFAULT, [], {
		translation: { name: i18n.currentLocale === 'en' ? 'en' : 'de' },
	}).catch(console.warn);
}
