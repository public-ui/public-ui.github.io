import type { ReactNode } from 'react';
import React, { Children, isValidElement } from 'react';
import { KolLink } from '@public-ui/react-v19';
import { useHistory } from '@docusaurus/router';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { hasProtocol } from '@docusaurus/isInternalUrl';
import OriginalA from '@theme-original/MDXComponents/A';
import type { Props } from '@theme/MDXComponents/A';

/** Liest den Linktext aus, auch wenn er formatiert ist (`**fett**`, `` `Code` ``). `null`, wenn er nicht nur aus Text besteht. */
const getText = (node: ReactNode): string | null => {
	if (typeof node === 'string' || typeof node === 'number') return String(node);
	if (node === null || node === undefined || typeof node === 'boolean') return '';
	if (Array.isArray(node)) {
		const parts = node.map(getText);
		return parts.includes(null) ? null : parts.join('');
	}
	if (isValidElement<{ children?: ReactNode }>(node)) {
		if (node.type === 'img') return null;
		return node.props.children === undefined ? null : getText(Children.toArray(node.props.children));
	}
	return null;
};

/**
 * Rendert Markdown-Links (`[Text](/docs/…)`) als `KolLink`.
 *
 * Die Doku verlinkt bewusst mit KoliBri-Links, um zu zeigen, dass sie in einer Anwendung funktionieren.
 * Was `@docusaurus/Link` sonst übernimmt, macht diese Komponente selbst:
 * - baseUrl und Sprachpräfix (z. B. `/v5/en/`) vor interne Pfade setzen,
 * - interne Links an die Prüfung auf tote Links (`onBrokenLinks`) melden,
 * - interne Links ohne Neuladen der Seite öffnen, externe in einem neuen Tab.
 *
 * Fußnoten und Links, deren Inhalt nicht nur Text ist (z. B. Bilder), rendert weiter Docusaurus.
 */
export default function MDXA(props: Props): ReactNode {
	const {
		href = '',
		children,
		id,
		target,
		'data-noBrokenLinkCheck': noBrokenLinkCheck,
	} = props as Props & {
		'data-noBrokenLinkCheck'?: boolean;
	};
	const history = useHistory();
	const brokenLinks = useBrokenLinks();

	// `pathname://` markiert in Docusaurus Ziele, die keine Seite sind (z. B. statische Dateien).
	const isPathnameLink = href.startsWith('pathname://');
	const path = isPathnameLink ? href.slice('pathname://'.length) : href;
	const isInternal = !hasProtocol(path);
	const { withBaseUrl } = useBaseUrlUtils();
	// Wie @docusaurus/Link: nur Pfade ab der Wurzel bekommen baseUrl und Sprachpräfix, relative bleiben relativ.
	const resolvedHref = path.startsWith('/') ? withBaseUrl(path) : path;
	const label = getText(children);

	if (id || props['data-footnote-ref'] || !label) {
		return <OriginalA {...props} />;
	}
	if (isInternal && !isPathnameLink && !noBrokenLinkCheck) {
		brokenLinks.collectLink(resolvedHref);
	}

	const isWebLink = /^https?:\/\//.test(path) || path.startsWith('//');
	const linkTarget = target ?? (isWebLink ? '_blank' : undefined);
	// Sprungmarken auf derselben Seite (`#…`) übernimmt der Browser.
	const useRouter = isInternal && !isPathnameLink && !linkTarget && !path.startsWith('#');

	return (
		<KolLink
			_href={resolvedHref}
			_label={label}
			_target={linkTarget}
			_on={
				useRouter
					? {
							onClick: (event: Event) => {
								const mouseEvent = event as MouseEvent;
								// Strg-/Cmd-/Umschalt-Klick öffnet weiterhin einen neuen Tab bzw. ein neues Fenster.
								if (mouseEvent.ctrlKey || mouseEvent.metaKey || mouseEvent.shiftKey || mouseEvent.altKey) return;
								event.preventDefault();
								history.push(resolvedHref);
							},
					  }
					: undefined
			}
		/>
	);
}
