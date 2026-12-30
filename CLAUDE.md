# public-ui.github.io

Docusaurus v3 documentation site for the KoliBri web component library (`@public-ui/*`). German is the default locale, English translations live in `i18n/en/docusaurus-plugin-content-docs/current/`.

## Commands

- Package manager is **pnpm** (`pnpm install`). The postinstall copies assets from `@public-ui/*` into `static/assets`.
- `pnpm run startonly` starts the dev server on http://localhost:3000 without regenerating the API readmes; `npm start` runs `gen:doc` first.
- `pnpm run lint` = `tsc` + ESLint on `src` + `scripts/check.preview.context.js` + `scripts/check.internal.links.js` + `scripts/check.translations.js`. MDX is covered by neither `tsc` nor ESLint – these three checks are the only automated MDX checks, so also open changed pages in the dev server.
- `pnpm run format` checks Prettier for `blog`, `docs`, `src`.
- `pnpm run build` is slow (several minutes). Run it before merging, not for every edit.
- `readmes/` is generated from `node_modules/@public-ui/components/doc` by `gen:doc` and is git-ignored. It reflects the **installed** KoliBri version – after bumping `@public-ui/*` in `package.json`, run `pnpm install` and `pnpm run gen:doc`.

## Versions

Each KoliBri major has its own branch: `main` = the latest released major (site root), `next` = preview of the following major (its own `/vN/` folder), `release/N` = older majors (`/vN/`). Changes for both majors go to `main` (then `main` is merged into `next`), changes that only concern the upcoming major go to `next`. The current mapping of branches to versions is in `version.config.js` and `.github/workflows/update.yml`. Version-specific settings live only in `version.config.js` – don't hard-code base URLs, version labels or asset URLs elsewhere. Links in the docs are deliberately KoliBri links (to show they work in an application): Markdown links (`[Text](/docs/…)`) are rendered as `KolLink` by `src/theme/MDXComponents/A.tsx`, which also adds base URL and locale and reports them to `onBrokenLinks`. Inside JSX use `<InternalLink to="…" />` (`staticFile` for files from `static/`), in components `useBaseUrl` – no root-absolute `_href="/docs/…"`. The same applies to image paths: Markdown images (`![Alt](/assets/…)`) or `useBaseUrl`, no root-absolute `src="/assets/…"`. Markdown tables are likewise rendered as `KolTableStateless` by `src/theme/MDXComponents/Table.tsx`; write plain Markdown tables. Column headers must be plain text (inline code loses its formatting, superscripts and components keep the table native). The generated tables in `readmes/` stay native (`src/components/NativeTables.tsx`, added by `scripts/autogen.doc.js`). Sample app links use `<SampleAppLink route="…" />`, never a hard-coded `*.netlify.app` URL. Details and the switch checklist: README.md, section "Versions & branches".

## Conventions

- Conventional Commits (enforced by commitlint).
- Prettier: 120 characters, single quotes, tabs. `.md` files use spaces (`.editorconfig`).
- File names in English (they become the URL). No `slug` in frontmatter (only `docs/00-welcome.mdx` has one), no `tags`.
- Every change to a German page (`docs/`, `blog/`, including `_shared/` snippets) is also made in its English counterpart under `i18n/en/`, with the same headings, code blocks, images and components. CI enforces this: `scripts/check.translations.js` compares the structure (part of `lint`), the workflow `translations.yml` requires the English file to change in the same PR. For changes that need no translation (e.g. a German typo) maintainers set the PR label `no-translation-needed`.
- Translations: use the `translate()` function, not the `<Translate>` component. Keys are English kebab-case, the default `message` is German. No custom descriptions.
- Doc prose is German with correct umlauts; code, property names and technical terms stay English. Write property names in camelCase (`_hideMsg`, not `_hide-msg`). No gender forms (`Nutzer:innen`) – use neutral forms like `Nutzende`. Multi-part abbreviations get a non-breaking space written as entity (`z.&nbsp;B.`, `d.&nbsp;h.`) – not in inline code, code blocks or JSX props.

## Component documentation (`docs/30-components/`)

### Page structure

The chapters, their order and their required content are defined in [docs/30-components/_STRUCTURE.md](docs/30-components/_STRUCTURE.md) – the single source of truth, read it before editing a component page. The schema is not repeated here. `input-number.mdx` is the blueprint for all form components.

### Previews

Every `<XyzPreview>` needs a `context` matching its section; presentation is derived from `PREVIEW_CONTEXT_CONFIG` in `src/components/previews/Preview.tsx`.

| Section               | `context`      | Properties offered       |
| --------------------- | -------------- | ------------------------ |
| `## Beispiel`         | `"example"`    | none                     |
| `## Playground`       | `"playground"` | all sensible ones        |
| `## Funktionalitäten` | `"feature"`    | only `visibleProperties` |

- `visibleProperties` is required for `context="feature"` and may only contain keys defined in the preview's `propertyComponents`. Add a missing control to the preview (e.g. `_touched: <BooleanProperty label="Touched" />`) if the component supports the property.
- Examples must show the feature immediately – set `initialProps` (e.g. `_value`) instead of telling the reader to type or select something first. Previews that keep `_value` in internal state must initialise it from `props.initialProps?._value` (see `Textarea.tsx`, `Combobox.tsx`).
- A basic example must be meaningful on its own (a Combobox needs `_suggestions`, a Radio or Select needs `_options`).

### Shared snippets (`_shared/`)

Text repeated across pages lives once as MDX in `docs/30-components/_shared/` and is imported (`import LabelNote from './_shared/a11y-properties/label.md';`). The leading underscore keeps Docusaurus from routing the snippets or listing them in the autogenerated sidebar.

- `a11y-properties/` – single bullets for "Barrierefreiheit", used as `* <LabelNote />`
- `features/` – complete feature sections for "Funktionalitäten"
- `feature-properties/` – single property bullets (`- <DisabledProp />`) for properties not every component has
- `faq/` – complete FAQ entries (bold question plus answer) shared by several components
- `keyboard/`, `api/` – keyboard intros/notes and the events intro

Use a snippet only if it is accurate for the component; otherwise write local text. Change the snippet instead of copying and adapting it. Delete snippets that are no longer imported. Snippets must not contain headings (they don't show up in the TOC).

### Content rules

These come from review feedback on the form components:

- **"Barrierefreiheit" explains what KoliBri adds on top of the native element, which decisions were made, and which accessibility recommendations follow.** Ask: does a developer or accessibility tester gain anything from this?
- **No implementation details** there – no ARIA roles/attributes, `tabindex`, hidden elements, CSS tricks or internal mechanics. Describe what users and screen readers observably experience instead. The implementation is visible in the source.
- **No duplication**: if something is already in "Konkrete Designentscheidungen", it doesn't need a bullet as well.
- **Features belong in "Funktionalitäten"** (clear button, visibility toggle, file selection, variants …), including their accessibility-relevant behaviour, not as an accessibility bullet.
- **General recommendations belong in "FAQ" answers** (e.g. validating values in the application).
- **Rationales need evidence, but unbacked ones are not deleted silently**: check every "Begründung", "bewusst", "um … zu" against the KoliBri source (code comments, JSDoc) and its git history. Never invent new reasons. If an existing rationale can't be backed, leave it in place and list it (quote, location, what you searched) for the maintainers to verify – the docs may be the only place a decision was recorded. Only statements the code actually contradicts are corrected, and those corrections are reported as well.

### Verifying against KoliBri

Check behaviour against the KoliBri source at the version pinned in `package.json` (repo `public-ui/kolibri`, tag e.g. `4.4.0`, path `packages/components/src`), not against old docs or the readmes alone. Readme/JSDoc texts can be outdated (e.g. `_hideMsg` claims the message stays in the DOM; it is removed entirely). Don't mention or link KoliBri bugs in the docs – no "Hinweis: … siehe Issue #…" notes; the page describes behaviour, bugs are tracked only in issues. Name bugs you find in the report/PR and, after the user's go-ahead, file them as issues in `public-ui/kolibri`. Issue links that back a design decision (e.g. a "Begründung" in "Konkrete Designentscheidungen") are not bug notes and stay.
