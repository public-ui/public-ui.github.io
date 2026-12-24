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
	const { status, currentReleaseUrl } = useDocsVersion();

	if (status === 'current') {
		return null;
	}

	const hint =
		status === 'preview'
			? translate(
					{
						id: 'custom.docs-preview-hint',
						message:
							'Dies ist eine Vorschau der Dokumentation für die nächste Version von KoliBri - Public UI. Zur aktuellen Version: {link}.',
					},
					{ link: 'LINK' }
			  )
			: translate(
					{
						id: 'custom.docs-version-hint',
						message: 'Diese Dokumentation beschreibt eine archivierte Version von KoliBri - Public UI. Zur aktuellsten Version: {link}.',
					},
					{ link: 'LINK' }
			  );
	const [beforeLink, afterLink] = hint.split('LINK');
	const href = `${currentReleaseUrl}${i18n.currentLocale === i18n.defaultLocale ? '' : `${i18n.currentLocale}/`}`;

	return (
		<p className="version-hint">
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
