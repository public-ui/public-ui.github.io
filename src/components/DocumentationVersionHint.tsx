import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { KolLink } from '@public-ui/react';
import React, { type ReactNode } from 'react';

/**
 * Hinweisleiste über der Navbar für archivierte Versionen. Der Link zeigt
 * immer auf das neueste Release (Root der Website) und nennt bewusst keine
 * Version, damit dieser Hinweis bei einem neuen Major nicht angepasst werden muss.
 */
export default function DocumentationVersionHint(): ReactNode {
	const { i18n } = useDocusaurusContext();
	return (
		<p className="version-hint">
			<Translate
				id="custom.docs-version-hint"
				values={{
					link: (
						<KolLink
							style={{
								padding: '0 .25rem',
							}}
							_href={`https://public-ui.github.io${i18n.currentLocale === 'en' ? '/en' : ''}`}
							_label={'https://public-ui.github.io'}
						></KolLink>
					),
				}}
			/>
		</p>
	);
}
