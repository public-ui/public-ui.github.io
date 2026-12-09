import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * Versionsdaten aus `version.config.js`, bereitgestellt über
 * `customFields.version` in docusaurus.config.js.
 */
export type DocsVersion = {
	major: number;
	status: 'current' | 'preview' | 'archived';
	currentReleaseUrl: string;
	sampleAppUrl: string;
};

export const useDocsVersion = (): DocsVersion => {
	const { siteConfig } = useDocusaurusContext();
	return siteConfig.customFields?.version as DocsVersion;
};
