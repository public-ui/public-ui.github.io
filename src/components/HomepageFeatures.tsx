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
 * „Warum KoliBri?": die Kernaussagen des Imagefilms als lesbarer Text,
 * jeweils mit einem Link auf die Seite, die die Aussage belegt.
 */
export default function HomepageFeatures(): ReactElement {
	const reasons: Reason[] = [
		{
			kicker: translate({ id: 'custom.home.reason-a11y-kicker', message: 'Barrierefreiheit' }),
			title: translate({ id: 'custom.home.reason-a11y-title', message: 'Lässt sich nicht abschalten' }),
			text: translate({
				id: 'custom.home.reason-a11y-text',
				message:
					'Die Bezeichnung ist Pflicht, Fokus und Tastaturbedienung sind eingebaut. Die Regeln stecken im Element, nicht in jedem Projekt.',
			}),
			link: (
				<InternalLink
					to="/docs/test-results"
					_label={translate({ id: 'custom.home.reason-a11y-link', message: 'Testergebnisse ansehen' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-standard-kicker', message: 'Zukunftssicher' }),
			title: translate({ id: 'custom.home.reason-standard-title', message: 'Webstandard statt Framework-Zyklus' }),
			text: translate({
				id: 'custom.home.reason-standard-text',
				message:
					'Web Components laufen in jedem modernen Browser – direkt oder über Adapter für React, Angular, Vue, Solid und Preact. Wechselt die Technik, bleiben die Elemente.',
			}),
			link: (
				<InternalLink
					to="/docs/get-started/frameworks"
					_label={translate({ id: 'custom.home.reason-standard-link', message: 'Frameworks und Pakete' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-theming-kicker', message: 'Design' }),
			title: translate({ id: 'custom.home.reason-theming-title', message: 'Ihr Styleguide als Theme' }),
			text: translate({
				id: 'custom.home.reason-theming-text',
				message:
					'Das Aussehen kommt aus einem Theme. Vorgegebene Styleguides setzen Sie mit dem Theme-Template um – einmal für alle Anwendungen.',
			}),
			link: (
				<InternalLink
					to="/docs/concepts/styling/theming"
					_label={translate({ id: 'custom.home.reason-theming-link', message: 'Theming' })}
				/>
			),
		},
		{
			kicker: translate({ id: 'custom.home.reason-license-kicker', message: 'Lizenz' }),
			title: translate({ id: 'custom.home.reason-license-title', message: 'Public Money, Public Code' }),
			text: translate({
				id: 'custom.home.reason-license-text',
				message: 'Frei unter der EUPL 1.2, ohne Lizenzgebühr. Wer KoliBri weitergibt, gibt den Quellcode mit.',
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
			kicker: translate({ id: 'custom.home.reason-trust-kicker', message: 'Vertrauen' }),
			title: translate({ id: 'custom.home.reason-trust-title', message: 'Offen heißt nachprüfbar' }),
			text: translate({
				id: 'custom.home.reason-trust-text',
				message:
					'Jede Codezeile ist öffentlich. KoliBri sendet keine Daten, und jedes Paket kommt mit Herkunftsnachweis aus einem öffentlichen Build.',
			}),
			link: (
				<InternalLink
					to="/docs/concepts/data-protection"
					_label={translate({ id: 'custom.home.reason-trust-link', message: 'Datenschutzkonzept' })}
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
