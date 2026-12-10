import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { KolLink } from '@public-ui/react-v19';
import React, { type ReactNode } from 'react';
import { useDocsVersion } from '@site/src/shares/version';

/**
 * Hinweisleiste über der Navbar für Versionen, die nicht die aktuelle sind:
 * eine archivierte Major oder die Vorschau auf die nächste Major.
 */
export default function DocumentationVersionHint(): ReactNode {
	const { i18n } = useDocusaurusContext();
	const { major, status, currentReleaseUrl } = useDocsVersion();

	if (status === 'current') {
		return null;
	}

	const hint =
		status === 'preview'
			? translate(
					{
						id: 'custom.docs-preview-hint',
						message:
							'Dies ist eine Vorschau der Dokumentation für KoliBri - Public UI {version}, das noch nicht veröffentlicht ist. Zur aktuellen Version: {link}.',
					},
					{ version: 'VERSION', link: 'LINK' }
			  )
			: translate(
					{
						id: 'custom.docs-version-hint',
						message: 'Diese Dokumentation beschreibt KoliBri - Public UI {version}. Zur aktuellen Version: {link}.',
					},
					{ version: 'VERSION', link: 'LINK' }
			  );
	const [beforeVersion, afterVersion] = hint.split('VERSION');
	const [beforeLink, afterLink] = afterVersion.split('LINK');
	const href = `${currentReleaseUrl}${i18n.currentLocale === i18n.defaultLocale ? '' : `${i18n.currentLocale}/`}`;

	return (
		<p className="version-hint">
			{beforeVersion}
			<b>v{major}</b>
			{beforeLink}
			<KolLink
				style={{
					padding: '0 .25rem',
				}}
				_href={href}
				_label={currentReleaseUrl.replace(/\/$/, '')}
			></KolLink>
			{afterLink}
		</p>
	);
}
