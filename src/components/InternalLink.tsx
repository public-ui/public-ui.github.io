import type { ComponentProps, FC } from 'react';
import React from 'react';
import { KolLink } from '@public-ui/react-v19';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

type InternalLinkProps = Omit<ComponentProps<typeof KolLink>, '_href'> & {
	/** Pfad innerhalb dieser Doku ohne Versions- und Sprachpräfix, z. B. `/docs/concepts/architecture`. */
	to: string;
	/**
	 * Für Ziele, die keine Docusaurus-Seite sind, sondern statische Dateien aus `static/`
	 * (z. B. `/designer/`). Die Prüfung auf tote Links kennt nur Seiten und würde sie sonst melden.
	 */
	staticFile?: boolean;
};

/**
 * `KolLink` für Ziele innerhalb dieser Doku.
 *
 * Die Doku verlinkt bewusst mit KoliBri-Links, um zu zeigen, dass sie in einer Anwendung funktionieren.
 * Docusaurus schreibt `_href` aber nicht um: Die Komponente setzt baseUrl und Sprachpräfix der aktuellen
 * Seite (z. B. `/v5/en/`) vor den Pfad und meldet Seiten-Links an die Docusaurus-Prüfung auf tote Links
 * (`onBrokenLinks`).
 */
export const InternalLink: FC<InternalLinkProps> = ({ to, staticFile = false, ...props }) => {
	const href = useBaseUrl(to);
	const brokenLinks = useBrokenLinks();
	if (!staticFile) {
		brokenLinks.collectLink(href);
	}
	return <KolLink {...props} _href={href} />;
};
