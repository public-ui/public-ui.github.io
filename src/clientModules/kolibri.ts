import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import { bootstrap } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';
import { defineCustomElement as defineKolAbbr } from '@public-ui/components/dist/components/kol-abbr.js';
import { defineCustomElement as defineKolAccordion } from '@public-ui/components/dist/components/kol-accordion.js';
import { defineCustomElement as defineKolAlert } from '@public-ui/components/dist/components/kol-alert.js';
import { defineCustomElement as defineKolAvatar } from '@public-ui/components/dist/components/kol-avatar.js';
import { defineCustomElement as defineKolBadge } from '@public-ui/components/dist/components/kol-badge.js';
import { defineCustomElement as defineKolBreadcrumb } from '@public-ui/components/dist/components/kol-breadcrumb.js';
import { defineCustomElement as defineKolButton } from '@public-ui/components/dist/components/kol-button.js';
import { defineCustomElement as defineKolButtonLink } from '@public-ui/components/dist/components/kol-button-link.js';
import { defineCustomElement as defineKolCard } from '@public-ui/components/dist/components/kol-card.js';
import { defineCustomElement as defineKolCombobox } from '@public-ui/components/dist/components/kol-combobox.js';
import { defineCustomElement as defineKolDetails } from '@public-ui/components/dist/components/kol-details.js';
import { defineCustomElement as defineKolDialog } from '@public-ui/components/dist/components/kol-dialog.js';
import { defineCustomElement as defineKolDrawer } from '@public-ui/components/dist/components/kol-drawer.js';
import { defineCustomElement as defineKolForm } from '@public-ui/components/dist/components/kol-form.js';
import { defineCustomElement as defineKolHeading } from '@public-ui/components/dist/components/kol-heading.js';
import { defineCustomElement as defineKolIcon } from '@public-ui/components/dist/components/kol-icon.js';
import { defineCustomElement as defineKolImage } from '@public-ui/components/dist/components/kol-image.js';
import { defineCustomElement as defineKolInputCheckbox } from '@public-ui/components/dist/components/kol-input-checkbox.js';
import { defineCustomElement as defineKolInputColor } from '@public-ui/components/dist/components/kol-input-color.js';
import { defineCustomElement as defineKolInputDate } from '@public-ui/components/dist/components/kol-input-date.js';
import { defineCustomElement as defineKolInputEmail } from '@public-ui/components/dist/components/kol-input-email.js';
import { defineCustomElement as defineKolInputFile } from '@public-ui/components/dist/components/kol-input-file.js';
import { defineCustomElement as defineKolInputNumber } from '@public-ui/components/dist/components/kol-input-number.js';
import { defineCustomElement as defineKolInputPassword } from '@public-ui/components/dist/components/kol-input-password.js';
import { defineCustomElement as defineKolInputRadio } from '@public-ui/components/dist/components/kol-input-radio.js';
import { defineCustomElement as defineKolInputRange } from '@public-ui/components/dist/components/kol-input-range.js';
import { defineCustomElement as defineKolInputText } from '@public-ui/components/dist/components/kol-input-text.js';
import { defineCustomElement as defineKolKolibri } from '@public-ui/components/dist/components/kol-kolibri.js';
import { defineCustomElement as defineKolLink } from '@public-ui/components/dist/components/kol-link.js';
import { defineCustomElement as defineKolLinkButton } from '@public-ui/components/dist/components/kol-link-button.js';
import { defineCustomElement as defineKolMeter } from '@public-ui/components/dist/components/kol-meter.js';
import { defineCustomElement as defineKolModal } from '@public-ui/components/dist/components/kol-modal.js';
import { defineCustomElement as defineKolNav } from '@public-ui/components/dist/components/kol-nav.js';
import { defineCustomElement as defineKolPagination } from '@public-ui/components/dist/components/kol-pagination.js';
import { defineCustomElement as defineKolPopoverButton } from '@public-ui/components/dist/components/kol-popover-button.js';
import { defineCustomElement as defineKolProgress } from '@public-ui/components/dist/components/kol-progress.js';
import { defineCustomElement as defineKolQuote } from '@public-ui/components/dist/components/kol-quote.js';
import { defineCustomElement as defineKolSelect } from '@public-ui/components/dist/components/kol-select.js';
import { defineCustomElement as defineKolSingleSelect } from '@public-ui/components/dist/components/kol-single-select.js';
import { defineCustomElement as defineKolSkipNav } from '@public-ui/components/dist/components/kol-skip-nav.js';
import { defineCustomElement as defineKolSpin } from '@public-ui/components/dist/components/kol-spin.js';
import { defineCustomElement as defineKolSplitButton } from '@public-ui/components/dist/components/kol-split-button.js';
import { defineCustomElement as defineKolTableStateful } from '@public-ui/components/dist/components/kol-table-stateful.js';
import { defineCustomElement as defineKolTableStateless } from '@public-ui/components/dist/components/kol-table-stateless.js';
import { defineCustomElement as defineKolTabs } from '@public-ui/components/dist/components/kol-tabs.js';
import { defineCustomElement as defineKolTextarea } from '@public-ui/components/dist/components/kol-textarea.js';
import { defineCustomElement as defineKolToolbar } from '@public-ui/components/dist/components/kol-toolbar.js';
import { defineCustomElement as defineKolTree } from '@public-ui/components/dist/components/kol-tree.js';
import { defineCustomElement as defineKolTreeItem } from '@public-ui/components/dist/components/kol-tree-item.js';
import { defineCustomElement as defineKolVersion } from '@public-ui/components/dist/components/kol-version.js';

/*
 * Icon-Fonts auf Dokumentebene. Die Glyph-Klassen bringt das Theme in jedes Shadow-DOM mit,
 * die `@font-face`-Regeln müssen aber im Dokument stehen (KoliBri 5: Font Awesome ist eine
 * Peer-Dependency von `@public-ui/theme-default`, KolIcons kommt mit `@public-ui/components`).
 */
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@public-ui/components/assets/kolicons/style.css';

/**
 * Definiert alle KoliBri-Elemente aus dem Custom-Elements-Build – denselben, den die Komponenten
 * aus `@public-ui/react-v19` verwenden. Der Lazy-Loader darf nicht zusätzlich registriert werden,
 * weil seine Elemente die Props der React-Komponenten nicht erhalten. Vorab definiert werden müssen
 * die Elemente trotzdem, weil MDX-Seiten und HTML-Strings `<kol-…>`-Tags auch direkt verwenden.
 */
const defineCustomElements = (): void => {
	defineKolAbbr();
	defineKolAccordion();
	defineKolAlert();
	defineKolAvatar();
	defineKolBadge();
	defineKolBreadcrumb();
	defineKolButton();
	defineKolButtonLink();
	defineKolCard();
	defineKolCombobox();
	defineKolDetails();
	defineKolDialog();
	defineKolDrawer();
	defineKolForm();
	defineKolHeading();
	defineKolIcon();
	defineKolImage();
	defineKolInputCheckbox();
	defineKolInputColor();
	defineKolInputDate();
	defineKolInputEmail();
	defineKolInputFile();
	defineKolInputNumber();
	defineKolInputPassword();
	defineKolInputRadio();
	defineKolInputRange();
	defineKolInputText();
	defineKolKolibri();
	defineKolLink();
	defineKolLinkButton();
	defineKolMeter();
	defineKolModal();
	defineKolNav();
	defineKolPagination();
	defineKolPopoverButton();
	defineKolProgress();
	defineKolQuote();
	defineKolSelect();
	defineKolSingleSelect();
	defineKolSkipNav();
	defineKolSpin();
	defineKolSplitButton();
	defineKolTableStateful();
	defineKolTableStateless();
	defineKolTabs();
	defineKolTextarea();
	defineKolToolbar();
	defineKolTree();
	defineKolTreeItem();
	defineKolVersion();
};

/*
 * Das Theme muss registriert sein, bevor React die erste KoliBri-Komponente rendert: Die
 * React-Komponenten definieren ihr Element beim ersten Rendern, und Elemente, die vor der
 * Registrierung gestylt wurden, übernehmen das Theme nicht nachträglich. Client-Module laufen vor
 * der Hydration.
 */
if (ExecutionEnvironment.canUseDOM) {
	bootstrap(DEFAULT, defineCustomElements).catch(console.warn);
}
