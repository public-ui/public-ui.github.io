import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { KolLinkButton } from '@public-ui/react-v19';
import type { FC } from 'react';
import React from 'react';

export const LanguageSwitch: FC = () => {
	const { i18n, siteConfig } = useDocusaurusContext();

	const location = useLocation();

	// siteConfig.baseUrl enthält das Locale-Präfix (z. B. `/v3/en/`), die Wurzel der Version nicht.
	const localePrefix = i18n.currentLocale === i18n.defaultLocale ? '' : `${i18n.currentLocale}/`;
	const versionBaseUrl = siteConfig.baseUrl.slice(0, siteConfig.baseUrl.length - localePrefix.length);
	// Startseite ohne abschließenden Slash (z. B. `/v3/en`) wie `/v3/en/` behandeln.
	const pathname = `${location.pathname}/` === siteConfig.baseUrl ? siteConfig.baseUrl : location.pathname;
	const pagePath = pathname.startsWith(siteConfig.baseUrl)
		? pathname.slice(siteConfig.baseUrl.length)
		: pathname.replace(/^\//, '');

	return (
		<div>
			{i18n.currentLocale === 'de' ? (
				<KolLinkButton
					_href={`${versionBaseUrl}en/${pagePath}`}
					_label="Switch to English"
					_hideLabel
					_icons="codicon codicon-globe"
					_tooltipAlign="left"
					_variant="ghost"
				/>
			) : (
				<KolLinkButton
					_href={`${versionBaseUrl}${pagePath}`}
					_label="Zu Deutsch wechseln"
					_hideLabel
					_icons="codicon codicon-globe"
					_tooltipAlign="left"
					_variant="ghost"
				/>
			)}
		</div>
	);
};
