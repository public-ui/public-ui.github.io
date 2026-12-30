import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

/**
 * `_href` für KoliBri-Komponenten (z. B. `KolLinkButton`) mit Ziel innerhalb dieser Doku.
 *
 * Wie `InternalLink`: setzt baseUrl und Sprachpräfix vor den Pfad und meldet den Link an die
 * Docusaurus-Prüfung auf tote Links (`onBrokenLinks`).
 */
export const useInternalHref = (to: string): string => {
	const href = useBaseUrl(to);
	useBrokenLinks().collectLink(href);
	return href;
};
