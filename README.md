# Website

This website is built using [Docusaurus 2](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
$ pnpm i
```

## Local Development

```bash
$ npm start
$ npm start -- --locale en
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
$ npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Versions & branches

Every KoliBri major version has its own branch and its own build, because a build can only contain one installed KoliBri version (live previews, generated readmes, assets). Docusaurus' built-in docs versioning is therefore not used.

| Branch      | KoliBri | URL                               |
| ----------- | ------- | --------------------------------- |
| `main`      | v4      | https://public-ui.github.io/      |
| `next`      | v5      | https://public-ui.github.io/v5/   |
| `release/3` | v3      | https://public-ui.github.io/v3/   |
| `release/2` | v2      | https://public-ui.github.io/v2/   |

`.github/workflows/update.yml` deploys each branch into its folder on `gh-pages`. A new folder needs both an entry in the branch mapping and in `clean-exclude` of the root deploy – otherwise the next deploy of `main` deletes it. Everything else on `gh-pages` outside the excluded folders is removed by the next deploy of `main`. PR previews are only deployed to Netlify (`.github/workflows/draft-deploy.yml`), not to `gh-pages`. Everything version-specific (base URL, version dropdown, preview/archive hint, `noindex`, asset URLs, sample app link) is derived from [`version.config.js`](version.config.js). `VERSIONS` is identical on all branches; the branches only differ in `CURRENT_MAJOR`.

Internal links must respect the base URL and the locale. Links are deliberately KoliBri links: Markdown links (`[Text](/docs/…)`) are rendered as `KolLink` by [`src/theme/MDXComponents/A.tsx`](src/theme/MDXComponents/A.tsx), which adds base URL and locale, reports internal targets to `onBrokenLinks` and keeps client-side navigation. Where JSX is needed, use `<InternalLink to="/docs/…" />` (with `staticFile` for targets in `static/` such as `/designer/`), in components `useBaseUrl`. Root-absolute `_href="/docs/…"` on `KolLink` always points to the German root site, i.e. to another major in `/v5/` or `/v4/` and to the wrong language on English pages. Image paths follow the same rule: Markdown images (`![Alt](/assets/…)`) or `useBaseUrl`, no root-absolute `src="/assets/…"`. Link the sample app with `<SampleAppLink route="…" />`, which uses `sampleAppUrl` of the documented major. `scripts/check.internal.links.js` (part of `pnpm run lint`) enforces all of this outside of code blocks.

### Working on two majors in parallel

- Changes that apply to the current **and** the next major: pull request against `main`.
- Changes that only apply to the next major: pull request against `next`.
- Merge `main` into `next` regularly (merge, no rebase) so `next` keeps all shared changes.
- Never merge `next` into `main` before the release switch.

### Switching to a new major (e.g. v5 becomes the entry page)

Every push to `main` or `next` deploys immediately. The order below makes sure that the root and `/v5/` never receive a build with the swapped `VERSIONS`, except through the final merge.

1. Merge `main` into `next` one last time and set `@public-ui/*` on `next` to the final release. From now on, no more changes to `main`.
2. Create `release/4` from `main`. On `release/4` only, change `VERSIONS`: v5 gets `path: '/'` and loses the "(Beta)" label, v4 gets `path: '/v4/'`. `CURRENT_MAJOR` stays `4`, so the branch builds as archived version. Push it – `update.yml` already deploys `release/4` to `/v4/`.
3. Create a switch branch from `next` (e.g. `chore/switch-to-v5`, do **not** push it to `next`) and make the same `VERSIONS` change there. In the same branch update `auto-dependency-updater.yml` (main = v5, release/4 = v4, remove `next`) and `dependabot.yml` (`release/4` instead of `next`).
4. Open a pull request from the switch branch into `main` and merge it. The merge deploys v5 to the root.
5. Delete the `next` branch and remove the outdated `v5/` folder from `gh-pages`.
6. Update the hard-coded version dropdowns on `release/3` and `release/2` (Version 4 → `/v4/`, Version 5 → `/`).
7. For the following major: first change `update.yml` on `main` (`next` → `v6`, add `v6/` to `clean-exclude`) and add v6 to `VERSIONS`, then create `next` from `main` with `CURRENT_MAJOR = 6`.

## Translation

Basic rules for translate the website:

- File names all in english - for SEO URLs.
- The translation should be as close as possible to the original text.
- The translation keys should be in English separated by dashes (kebab-case).
- The default translation text (`message`) should be in German. So we does not need always a description. Later they will be replaced with other language values.
- Only use the `translate` method! Do not use the `Translate` component!
- We handle no own translation descriptions.
- SEO-Urls
  - Do not use `slug` seo url definitions in the translated files (only `docs/welcome.md`).
  - The `slug` is automatically generated from the file name.
  - So all file names should be in English.
- All code samples should be in English.
- All technical terms should be in English.
- Use no tags: replace `/tags:(\n.+)+/` - `---`

### Keeping German and English in sync

German is the lead version. Whoever changes a page in `docs/` or `blog/` also updates its counterpart in `i18n/en/docusaurus-plugin-content-docs/current/` or `i18n/en/docusaurus-plugin-content-blog/`. Two checks make sure this isn't forgotten:

- `pnpm run check:translations` (part of `pnpm run lint`) compares all pages: each file must exist in both languages with the same heading levels, code blocks, images and components.
- The workflow [`translations.yml`](.github/workflows/translations.yml) fails if a pull request changes, adds, renames or deletes a German page without doing the same to the English one. Locally: `node scripts/check.translations.js --changed-since origin/main` (committed changes only).

If a change needs no translation, e.g. a typo in the German text, set the label `no-translation-needed` on the pull request. It only skips the workflow, not the structure check. Neither check can tell whether a translation is correct – that remains part of the review.
