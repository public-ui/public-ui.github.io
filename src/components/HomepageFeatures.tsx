import { translate } from '@docusaurus/Translate';
import { KolLink } from '@public-ui/react-v19';
import type { ReactElement, ReactNode } from 'react';
import Heading from '@theme/Heading';
import React from 'react';
import { InternalLink } from './InternalLink';

type Reason = {
	kicker: string;
	title: string;
	text: string;
	link: ReactNode;
};

function ReasonCard({ kicker, title, text, link }: Reason) {
	return (
		<div className="grid content-start gap-3 rounded-2xl border border-solid border-[#d7e3ec] bg-white p-7 text-[#1f2937]">
			<p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#42576e]">{kicker}</p>
			<Heading as="h3" className="m-0 text-xl font-bold leading-snug text-[#003a5c]">
				{title}
			</Heading>
			<p className="m-0">{text}</p>
			<p className="m-0 font-semibold">{link}</p>
		</div>
	);
}

/*
 * „Warum KoliBri?": die Gründe aus dem Wettbewerbsvortrag 2026 (Folie „Warum KoliBri?")
 * und dem Imagefilm, jeweils mit einem Link auf die Seite, die die Aussage belegt.
 */
export default function HomepageFeatures(): ReactElement {
	const reasons: Reason[] = [
		{
			kicker: translate({ id: 'custom.home.reason-design-kicker', message: 'Design' }),
			title: translate({ id: 'custom.home.reason-design-title', message: 'Barrierefreiheit im eigenen Design' }),
			text: translate({
				id: 'custom.home.reason-design-text',
				message:
					'Barrierefreie Komponenten, angepasst an ein beliebiges Corporate Design: Das Aussehen kommt aus einem Theme, die technische Basis bleibt dieselbe.',
			}),
			link: (
				<InternalLink
					to="/docs/concepts/styling/theming"
					_label={translate({ id: 'custom.home.reason-design-link', message: 'Theming' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-effort-kicker', message: 'Aufwand' }),
			title: translate({ id: 'custom.home.reason-effort-title', message: 'Weniger Entwicklungs- und Testaufwand' }),
			text: translate({
				id: 'custom.home.reason-effort-text',
				message:
					'Wiederverwenden statt neu entwickeln: Barrierefreiheit wird einmal umgesetzt und getestet – und gilt in jedem Projekt, das die Komponenten nutzt.',
			}),
			link: (
				<InternalLink
					to="/docs/test-results"
					_label={translate({ id: 'custom.home.reason-effort-link', message: 'Testergebnisse ansehen' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-sovereignty-kicker', message: 'Souveränität' }),
			title: translate({ id: 'custom.home.reason-sovereignty-title', message: 'Digitale Souveränität' }),
			text: translate({
				id: 'custom.home.reason-sovereignty-text',
				message:
					'Fachliche und technische Hoheit liegen beim ITZBund, gebaut wird auf offenen Webstandards. Das reduziert die Abhängigkeit von Herstellern.',
			}),
			link: (
				<InternalLink
					to="/docs/manifest"
					_label={translate({ id: 'custom.home.reason-sovereignty-link', message: 'Unser Manifest' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-open-kicker', message: 'Offenheit' }),
			title: translate({ id: 'custom.home.reason-open-title', message: 'Offen, transparent und rechtssicher' }),
			text: translate({
				id: 'custom.home.reason-open-text',
				message:
					'Frei unter der EUPL auf GitHub und openCode, offen für gemeinsame Weiterentwicklung. KoliBri sendet keine Daten, und jedes Paket kommt mit Herkunftsnachweis aus einem öffentlichen Build.',
			}),
			link: (
				<KolLink
					_href="https://github.com/public-ui/kolibri"
					_target="kolibri-github"
					_label={translate({ id: 'custom.home.reason-license-link', message: 'Quellcode auf GitHub' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-proven-kicker', message: 'Praxis' }),
			title: translate({ id: 'custom.home.reason-proven-title', message: 'Bewährt in der Verwaltung' }),
			text: translate({
				id: 'custom.home.reason-proven-text',
				message:
					'Über 60 Projekte setzen KoliBri ein – mit 375.000 Downloads allein im letzten Jahr, von einfachen Websites bis zu komplexen Fachanwendungen.',
			}),
			link: (
				<KolLink
					_href="https://www.npmjs.com/package/@public-ui/components"
					_target="kolibri-npm"
					_label={translate({ id: 'custom.home.reason-proven-link', message: 'KoliBri auf npm' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-quality-kicker', message: 'Qualität' }),
			title: translate({ id: 'custom.home.reason-quality-title', message: 'Kein Pflaster auf Browserfehler' }),
			text: translate({
				id: 'custom.home.reason-quality-text',
				message:
					'Lücken in Browsern und Hilfstechnologien dokumentieren wir öffentlich und melden sie den Herstellern – damit sie an der Quelle behoben werden.',
			}),
			link: (
				<InternalLink
					to="/docs/known-issues"
					_label={translate({ id: 'custom.home.reason-quality-link', message: 'Bekannte Probleme' })}
				/>
			),
		},
	];

	return (
		<section className="bg-[#eef5fa] text-[#1f2937]">
			<div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-24">
				<Heading as="h2" className="m-0 text-3xl font-bold text-[#003a5c] md:text-4xl">
					{translate({ id: 'custom.home.reasons-heading', message: 'Warum KoliBri?' })}
				</Heading>
				<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{reasons.map((reason) => (
						<ReasonCard key={reason.title} {...reason} />
					))}
				</div>
			</div>
		</section>
	);
}
