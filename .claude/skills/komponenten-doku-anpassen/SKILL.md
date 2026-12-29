---
name: komponenten-doku-anpassen
description: Überarbeitet eine KoliBri-Komponentendokumentation (docs/30-components/<komponente>.mdx) nach dem verbindlichen Kapitelschema (Blaupause input-number.mdx, Sammelticket public-ui/interne-todos#124) und prüft jede Aussage gegen den KoliBri-Quellcode. Verwende diesen Skill immer, wenn eine Komponenten-Doku angepasst, überarbeitet, vereinheitlicht oder „nach dem Schema/der Blaupause“ umgebaut werden soll, wenn ein Unter-Issue „Doku anpassen: <Komponente>“ bearbeitet wird oder wenn nur einzelne Kapitel einer Komponenten-Doku (Barrierefreiheit, Designentscheidungen, Tastatursteuerung, Funktionalitäten) überarbeitet werden sollen – auch für Nicht-Eingabe-Komponenten wie Accordion, Card oder Tabs.
---

# Komponenten-Doku nach dem Schema anpassen

Goal: one component page under `docs/30-components/` follows the fixed chapter structure, contains only verified statements, and reads like every other component page. The work ends with a checked page and a short report. Don't commit, push or open PRs unless the user asks. KoliBri bugs you find are reported and – only after the user has confirmed which ones – filed as issues in `public-ui/kolibri` (see step 6).

The German page is the lead version. Once it is final, bring the English translation under `i18n/en/docusaurus-plugin-content-docs/current/` in line with it (end of step 3) – CI fails for pull requests that change only the German side.

The content rules (no implementation details under "Barrierefreiheit", backed rationales, features in "Funktionalitäten", …) are in the repo's `CLAUDE.md`, which is loaded automatically. The chapter schema – which chapters exist, their order and what each must contain – is defined only in `docs/30-components/_STRUCTURE.md`; it is the single source of truth, so read it before editing and don't rely on a remembered chapter order. This skill adds the workflow. [references/kapitel-hinweise.md](references/kapitel-hinweise.md) adds what the schema doesn't cover: migrating pages from the old structure, MDX formats and per-chapter pitfalls.

## 1. Gather the sources

Read all of these before changing anything; the old page is a source of hints, not of truth.

- the page itself and the blueprint `docs/30-components/input-number.mdx` (for non-form components also `docs/30-components/accordion.mdx`)
- `docs/30-components/_STRUCTURE.md` – the binding chapter schema
- the preview `src/components/previews/components/<Name>.tsx` (which `propertyComponents` exist)
- the generated API readme `readmes/<komponente>/readme.md` (run `pnpm run gen:doc` if missing)
- all snippets in `docs/30-components/_shared/` (to know what can be reused)
- the KoliBri source for the component (see step 2)

## 2. Verify against KoliBri

Statements in the docs must match the KoliBri version pinned in `package.json` (`@public-ui/components`). The readmes/JSDoc lag behind the code, and old docs contain invented behaviour – every earlier rewrite found several errors this way.

- Locate the KoliBri repo. It is usually cloned next to this repo (e.g. `../kolibri`). If you can't find it, ask the user for the path rather than guessing; as a fallback read files via `gh api repos/public-ui/kolibri/contents/<path>?ref=<tag>`.
- Read at the tag, not the checked-out branch – the local clone is often on a feature branch: `git -C <kolibri> show <tag>:packages/components/src/components/<komponente>/shadow.tsx`. Shared behaviour lives in `functional-components/` and `functional-component-wrappers/`.
- For every rationale ("bewusst", "um … zu", "damit", a "Begründung" cell) look for evidence in code comments/JSDoc or `git -C <kolibri> log --grep=<term> -- <path>`. Sort each statement into one of three buckets:
  - **belegt** – evidence found: keep it.
  - **widerlegt** – the code shows something different: correct it and report the correction with file:line.
  - **nicht belegt** – no evidence either way: **leave it unchanged** and add it to the report for manual verification (quote, location in the page, where you searched). The docs may be the only place such a decision was ever recorded, so removing it silently would lose knowledge. Never replace it with a rationale of your own.
- Keyboard behaviour: native elements get their keys from the browser (say so via `keyboard/native-intro.md`); custom widgets (listbox, tabs, tree …) implement keys in KoliBri – read the key handlers and e2e tests. Also check for form submission on `Enter` (`propagateSubmitEventToForm`).
- Collect real bugs you stumble upon: what goes wrong, a minimal reproduction with the web component, expected behaviour, file:line at the tag. Check the browser where you can; mark suspicions you couldn't confirm as such. Don't document workarounds for unverified suspicions in the page.

## 3. Rebuild the page

Follow `docs/30-components/_STRUCTURE.md` chapter by chapter, with [references/kapitel-hinweise.md](references/kapitel-hinweise.md) for formats and pitfalls. Practical points learned from the form components:

- **Migrate pages from the old schema.** Many pages still have `## Verwendung` with `### Tastatursteuerung`, `### Best Practices / Empfehlungen`, `### Anwendungsfälle` and `### FAQ` below it, and the Playground before "Funktionalitäten". Chapters that no longer exist in `docs/30-components/_STRUCTURE.md` are not deleted – their content moves; the mapping table (old chapter → new place) is in the reference.
- **Keep existing content unless the code contradicts it.** Use cases, best practices, FAQs, links and design decisions from the old page stay – rewording is not the goal, structure and correctness are. Moving a statement to the chapter where it belongs is fine (including turning a recommendation into an FAQ answer); deleting it is only fine if it is refuted, a pure implementation detail, or an exact duplicate – and every deletion goes into the report.
- **Barrierefreiheit stays short.** For each bullet ask: is it an implementation detail (→ remove or describe the observable effect), a feature (→ Funktionalitäten), a general recommendation (→ FAQ) or already a row in "Konkrete Designentscheidungen" (→ remove)?
- **Konkrete Designentscheidungen are decisions with a reason.** Don't turn behaviour descriptions into rows, and don't fill the "Begründung" cell with a restatement of the decision ("Umsetzung nach Pattern X | Kopfbereich ist eine Schaltfläche …" is a description, not a reason). Existing rows stay (see step 2); a new row needs a backed rationale – otherwise describe the behaviour in the chapter where it belongs.
- **Each fact in one place.** Usage limits and recommendations go to the FAQ, feature behaviour to "Funktionalitäten", what users experience to "Barrierefreiheit". An FAQ entry only answers what the page doesn't already say – otherwise link to the section. Writing the same fact into four chapters makes the page longer and lets the copies drift apart.
- **FAQ entries are questions, not relabelled bullets.** When moving "Verwendung" or "Best Practices" content, find the question a developer would actually ask, group related recommendations under it, and merge with an existing FAQ entry on the same topic instead of adding a near-duplicate.
- **No purely visual details** (icon direction, colours, spacing) unless they matter for accessibility – the look comes from the theme and changes independently of the component.
- **Non-interactive or grouping components** (Card, Heading, Badge, Quote …): omit "Tastatursteuerung" if nothing is operable; describe what is grouped and how headings/structure reach assistive technology.
- **Snippets:** use a `_shared` snippet only if it is accurate for this component. If a text you write would be identical in other component pages, create a snippet (no headings inside) and mention it in the report; edit a snippet instead of copying and adapting it. When a snippet changes, check every page that imports it (`Select-String`/`grep` for the file name).
- **Previews:**
  - every preview needs `context` (`example` / `playground` / `feature`) matching its section, and `feature` previews need `visibleProperties`
  - add a missing control to the preview `.tsx` when the component supports the property (follow the existing pattern, e.g. `_touched: <BooleanProperty label="Touched" />`)
  - examples must show the feature immediately via `initialProps`; if a preview keeps `_value` in state, initialise it from `props.initialProps?._value`
- **No bug notes in the page**: don't mention or link KoliBri bugs anywhere on the page – bugs go into the report and, after confirmation, into a KoliBri issue (step 6). Existing bug notes ("Hinweis: … siehe Issue #…") on the page you are editing are removed and listed in the report. Issue links that back a design decision (e.g. a "Begründung" cell) are not bug notes and stay.
- German prose with correct umlauts, camelCase property names, tabs in JSX, single quotes. No gender forms (`Nutzer:innen`) – use neutral forms like `Nutzende`. Multi-part abbreviations get a non-breaking space written as entity (`z.&nbsp;B.`, `d.&nbsp;h.`) – not in inline code, code blocks or JSX props.

### English translation

Once the German page is final, apply the same changes to `i18n/en/docusaurus-plugin-content-docs/current/30-components/<komponente>.mdx`, and likewise for every changed snippet in `_shared/`. Translate as close to the original as possible and keep the structure identical: same chapters in the same order, same code blocks, images, previews and snippet imports.

## 4. Check

Run from the repo root:

```bash
node .claude/skills/komponenten-doku-anpassen/scripts/mdx-check.cjs . docs/30-components/<komponente>.mdx
node .claude/skills/komponenten-doku-anpassen/scripts/check-imports.cjs docs/30-components/<komponente>.mdx
node scripts/check.preview.context.js
node scripts/check.translations.js
```

If you changed a preview or snippet, also run `pnpm run lint` (tsc + ESLint + context check) and re-check every page importing the changed snippet.

Then open the page in the dev server (`pnpm run startonly`, http://localhost:3000/docs/components/<komponente>): it must render without "This page crashed", show every preview, and the feature examples must display their feature without user interaction. A dev server that compiled a broken intermediate state (e.g. merge conflict markers) can keep serving blank pages – restart it before debugging the page.

## 5. Report

End with a short German summary for the user:

1. Changed files
2. What changed per chapter (moved, removed, added), with the reason for every removal
3. **Nicht belegte Aussagen zur manuellen Prüfung** – statements left unchanged because no evidence was found: quote, location, where you searched. This list is the main input for the maintainers, so make each entry specific enough to verify quickly.
4. Widerlegte Aussagen – what the old page claimed, what KoliBri actually does (file:line at the tag), how the page was corrected
5. KoliBri-Bugs – confirmed bugs and unconfirmed suspicions, each with reproduction, expected behaviour and code reference, plus the result of the duplicate search (see step 6)
6. New or changed snippets and which other pages they affect
7. Open questions

## 6. File KoliBri bugs after confirmation

Bugs belong in the KoliBri backlog, not only in a chat report – but filing public issues is the user's call.

1. Before asking, search for duplicates: `gh issue list --repo public-ui/kolibri --state all --search "<Komponente> <Stichwort>"` (German and English terms). If an issue exists, name it instead of proposing a new one; if it's closed but the bug is back, propose a new issue that references it as a regression.
2. Ask the user which bugs to file (list them with a one-line summary and the duplicate result). File nothing without an explicit yes.
3. File each confirmed bug as its own issue in `public-ui/kolibri`, in German, with the sections **Problem**, **Reproduktion** (minimal web component snippet + steps), **Erwartetes Verhalten**, **Betroffene Komponenten**, **Codebeleg** (tag and paths relative to `packages/components/src/`) and a closing line referencing the docs work. Use only existing labels (e.g. `bug`, `a11y`, `doc`); check with `gh label list --repo public-ui/kolibri`. Write the body to a file and pass it with `--body-file` – umlauts and quotes break inline shell arguments.
4. Don't link the filed issues in the page. Name them (with URL) in the report and in the PR description instead.
