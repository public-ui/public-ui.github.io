// @ts-check

/**
 * Versionssteckbrief der Dokumentation.
 *
 * Jede KoliBri-Major hat einen eigenen Branch und einen eigenen Build:
 * `main` wird in die Root von https://public-ui.github.io/ deployt, alle anderen
 * Versionen in einen Unterordner (siehe `.github/workflows/update.yml`).
 *
 * `VERSIONS` ist auf allen Branches identisch. Die Branches unterscheiden sich
 * ausschließlich in `CURRENT_MAJOR`. baseUrl, Versions-Dropdown, Versionshinweis,
 * Suchmaschinen-Indexierung und Asset-URLs werden daraus abgeleitet.
 *
 * Ablauf beim Wechsel auf eine neue Major: siehe README.md, Abschnitt „Versions & branches“.
 */

/**
 * @typedef {object} DocsVersion
 * @property {number} major
 * @property {string | null} path Pfad unterhalb von https://public-ui.github.io, `null` wenn nicht mehr online.
 * @property {string} [label] Abweichende Beschriftung im Versions-Dropdown.
 * @property {string} [sampleAppUrl] Link zur Sample-App in der Toolbar.
 */

/** Major, die dieser Branch dokumentiert. */
const CURRENT_MAJOR = 4;

/** @type {DocsVersion[]} */
const VERSIONS = [
	{ major: 5, path: '/', sampleAppUrl: 'https://develop--kolibri-public-ui.netlify.app' },
	{ major: 4, path: '/v4/', label: 'Version 4 (LTS)', sampleAppUrl: 'https://release-4--kolibri-public-ui.netlify.app' },
	{ major: 3, path: '/v3/', sampleAppUrl: 'https://release-3--kolibri-public-ui.netlify.app' },
	{ major: 2, path: '/v2/', label: 'Version 2 (LTS)' },
	{ major: 1, path: null },
];

const PUBLIC_BASE_URL = 'https://public-ui.github.io';
const DEFAULT_SAMPLE_APP_URL = 'https://develop--kolibri-public-ui.netlify.app';

const current = VERSIONS.find((version) => version.major === CURRENT_MAJOR);
const released = VERSIONS.find((version) => version.path === '/');
if (!current || !current.path) {
	throw new Error(`version.config.js: CURRENT_MAJOR ${CURRENT_MAJOR} hat keinen Pfad in VERSIONS.`);
}
if (!released) {
	throw new Error('version.config.js: Keine Version in VERSIONS ist unter "/" deployt.');
}

/** @type {'current' | 'preview' | 'archived'} */
const status = current === released ? 'current' : current.major > released.major ? 'preview' : 'archived';

/**
 * Builds, die nicht nach https://public-ui.github.io deployt werden (z. B. Netlify-Drafts
 * in der Root einer eigenen Domain), überschreiben die baseUrl per `DOCS_BASE_URL`.
 */
const baseUrl = process.env.DOCS_BASE_URL || current.path;
if (!baseUrl.startsWith('/') || !baseUrl.endsWith('/')) {
	throw new Error(`version.config.js: baseUrl "${baseUrl}" muss mit "/" beginnen und enden.`);
}

/**
 * @param {DocsVersion} version
 * @returns {string}
 */
const getLabel = (version) => version.label ?? `Version ${version.major}`;

module.exports = {
	PUBLIC_BASE_URL,
	VERSIONS,
	getLabel,
	current,
	major: current.major,
	baseUrl,
	status,
	/** Vorschau-Versionen sollen nicht in Suchmaschinen auftauchen. */
	noIndex: status === 'preview',
	/** Einstiegsseite der veröffentlichten (aktuellen) Version. */
	currentReleaseUrl: `${PUBLIC_BASE_URL}/`,
	sampleAppUrl: current.sampleAppUrl ?? DEFAULT_SAMPLE_APP_URL,
};
