import type { ComponentProps, FC } from 'react';
import React from 'react';
import { KolLink } from '@public-ui/react-v19';
import useBaseUrl from '@docusaurus/useBaseUrl';

type InternalLinkProps = Omit<ComponentProps<typeof KolLink>, '_href'> & {
	/** Pfad innerhalb dieser Doku ohne Versions- und Sprachpräfix, z. B. `/docs/concepts/architecture`. */
	to: string;
};

/**
 * `KolLink` für Ziele innerhalb dieser Doku.
 *
 * Docusaurus schreibt `_href` nicht um. Die Komponente setzt baseUrl und Sprachpräfix der aktuellen Seite
 * (z. B. `/v5/en/`) vor den Pfad. Nur verwenden, wo ein Markdown-Link (`[Text](/docs/…)`) nicht passt,
 * etwa innerhalb von JSX – Markdown-Links prüft Docusaurus zusätzlich auf tote Links.
 */
export const InternalLink: FC<InternalLinkProps> = ({ to, ...props }) => {
	const href = useBaseUrl(to);
	return <KolLink {...props} _href={href} />;
};
