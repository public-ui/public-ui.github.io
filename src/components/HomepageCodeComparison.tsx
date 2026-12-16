import { translate } from '@docusaurus/Translate';
import { KolInputEmail } from '@public-ui/react-v19';
import CodeBlock from '@theme/CodeBlock';
import type { ReactElement } from 'react';
import Heading from '@theme/Heading';
import React from 'react';
import { InternalLink } from './InternalLink';

/*
 * Vorher/Nachher: dasselbe E-Mail-Feld mit Hinweis und Fehlermeldung einmal von Hand
 * und einmal als KoliBri-Element. Die Gegenüberstellung folgt dem Imagefilm
 * („Drei IDs, vier ARIA-Attribute – für ein einziges Feld").
 */
export default function HomepageCodeComparison(): ReactElement {
	const label = translate({ id: 'custom.home.compare-field-label', message: 'E-Mail-Adresse' });
	const hint = translate({ id: 'custom.home.compare-field-hint', message: 'Für die Eingangsbestätigung' });
	const error = translate({
		id: 'custom.home.compare-field-error',
		message: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
	});

	const manualCode = `<label for="email">${label}</label>
<input id="email" type="email"
  aria-required="true"
  aria-invalid="true"
  aria-describedby="email-hint email-error" />
<p id="email-hint">${hint}</p>
<p id="email-error" role="alert">
  ${error}
</p>`;

	const kolibriCode = `<kol-input-email
  _label="${label}"
  _hint="${hint}"
  _msg='{"_description": "${error}"}'
  _touched
  _required
></kol-input-email>`;

	return (
		<section className="bg-white text-[#1f2937]">
			<div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-24">
				<div className="grid max-w-3xl gap-3">
					<p className="m-0 text-sm font-bold uppercase tracking-[0.14em] text-[#42576e]">
						{translate({ id: 'custom.home.compare-kicker', message: 'Vorher / Nachher' })}
					</p>
					<Heading as="h2" className="m-0 text-3xl font-bold leading-tight text-[#003a5c] md:text-4xl">
						{translate({
							id: 'custom.home.compare-heading',
							message: 'Ein Feld. Von Hand: drei IDs, vier ARIA-Attribute. Mit KoliBri: ein Tag.',
						})}
					</Heading>
				</div>
				<div className="grid gap-6 lg:grid-cols-2">
					<div className="grid min-w-0 grid-cols-[minmax(0,1fr)] self-start overflow-hidden rounded-2xl border border-solid border-[#d7e3ec]">
						<Heading
							as="h3"
							className="m-0 border-0 border-b border-solid border-[#d7e3ec] bg-[#f6f8fa] px-5 py-3 text-base font-bold text-[#42576e]"
						>
							{translate({ id: 'custom.home.compare-manual', message: 'Von Hand – in jedem Projekt neu' })}
						</Heading>
						<CodeBlock language="html" className="homepage-code m-0">
							{manualCode}
						</CodeBlock>
					</div>
					<div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start overflow-hidden rounded-2xl border-2 border-solid border-[#003a5c]">
						<Heading as="h3" className="m-0 bg-[#003a5c] px-5 py-3 text-base font-bold text-white">
							{translate({ id: 'custom.home.compare-kolibri', message: 'Mit KoliBri – die Regeln stecken im Element' })}
						</Heading>
						<CodeBlock language="html" className="homepage-code m-0">
							{kolibriCode}
						</CodeBlock>
						<div className="grid gap-4 border-0 border-t border-solid border-[#d7e3ec] p-5">
							{/* _value und _touched vorab gesetzt, damit der Fehlerzustand sofort sichtbar ist. */}
							<KolInputEmail
								_label={label}
								_hint={hint}
								_msg={{ _description: error }}
								_value="name@beispiel"
								_touched
								_required
							/>
							<ul className="m-0 grid gap-1 pl-5">
								<li>
									{translate({
										id: 'custom.home.compare-point-label',
										message: 'Ohne Bezeichnung kein Element: _label ist Pflicht.',
									})}
								</li>
								<li>
									{translate({
										id: 'custom.home.compare-point-msg',
										message:
											'Hinweis und Fehlermeldung werden automatisch mit dem Feld verknüpft, das Feld wird als ungültig gekennzeichnet.',
									})}
								</li>
								<li>
									{translate({
										id: 'custom.home.compare-point-keyboard',
										message: 'Sichtbarer Fokus und vollständige Bedienung per Tastatur.',
									})}
								</li>
							</ul>
						</div>
					</div>
				</div>
				<p className="m-0 text-lg font-semibold">
					<InternalLink
						to="/docs/components/input-email"
						_label={translate({
							id: 'custom.home.compare-more',
							message: 'Alle Funktionen des E-Mail-Felds ansehen',
						})}
					/>
				</p>
			</div>
		</section>
	);
}
