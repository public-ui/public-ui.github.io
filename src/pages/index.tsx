import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { KolInputEmail, KolKolibri, KolLink, KolLinkButton } from '@public-ui/react-v19';
import HomepageCodeComparison from '@site/src/components/HomepageCodeComparison';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import { ITZLogo } from '@site/src/components/ITZLogo';
import { useInternalHref } from '@site/src/shares/internal-href';
import CodeBlock from '@theme/CodeBlock';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import type { FunctionComponent, ReactElement } from 'react';
import React from 'react';
import { KoliBriAbbr } from '../components/KoliBriAbbr';

/*
 * Bauplan-Motiv „Linien für Raum und Zeit": rein dekorativ, daher aria-hidden.
 * Choreografie und Reduced-Motion-Verhalten liegen in src/css/homepage-lines.css.
 */
const PLANE_HORIZON = 150;
const PLANE_BOTTOM = 640;
// Horizontale der Rasterebene: quadratische Abstände, dicht am Horizont, weit unten auseinander
const PLANE_ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) =>
	Math.round(PLANE_HORIZON + (PLANE_BOTTOM - PLANE_HORIZON) * (i / 9) ** 2)
);
// Fluchtlinien: Verteiler am unteren Rand, konvergieren im Fluchtpunkt (720, 150)
const PLANE_SPOKES = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((k) => 720 + k * 240);
const DIVE_SPOKES = [-5, -3, 3, 5];

const HeroLines: FunctionComponent = () => (
	<div className="hero-lines" aria-hidden="true">
		<svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
			{/* Konstruktionslinie im Himmelbereich (Raum) */}
			<line className="hero-line hero-line--draw" x1="80" y1="128" x2="1360" y2="128" pathLength="1440" />
			{/* Fadenkreuze */}
			<path className="hero-line hero-line--cross" d="M1120 120v16M1112 128h16" />
			{/* Rasterebene: flacht am Horizont in die Tiefe (Fluchtpunkt 720/150) */}
			<g className="hero-plane">
				<line
					className="hero-line hero-line--plane hero-line--horizon"
					x1="0"
					y1={PLANE_HORIZON}
					x2="1440"
					y2={PLANE_HORIZON}
				/>
				{PLANE_SPOKES.map((x) => (
					<line
						className="hero-line hero-line--plane"
						x1="720"
						y1={PLANE_HORIZON}
						x2={x}
						y2={PLANE_BOTTOM}
						key={`spoke-${x}`}
					/>
				))}
				{PLANE_ROWS.map((y) => (
					<line className="hero-line hero-line--plane" x1="0" y1={y} x2="1440" y2={y} key={`row-${y}`} />
				))}
				{DIVE_SPOKES.map((x, idx) => (
					<line
						className={`hero-line hero-line--dive${idx > 0 ? ` hero-line--dive-${idx + 1}` : ''}`}
						x1="720"
						y1={PLANE_HORIZON}
						x2={x}
						y2={PLANE_BOTTOM}
						pathLength="1000"
						key={`dive-${x}`}
					/>
				))}
			</g>
			{/* Signallinien (Zeit): Raumfahrtrouten in mehreren Ebenen */}
			<line className="hero-line hero-line--signal" x1="80" y1="320" x2="1360" y2="320" pathLength="1440" />
			<line
				className="hero-line hero-line--signal hero-line--s2"
				x1="40"
				y1="216"
				x2="1400"
				y2="216"
				pathLength="1440"
			/>
			<line
				className="hero-line hero-line--signal hero-line--s3"
				x1="120"
				y1="432"
				x2="1320"
				y2="432"
				pathLength="1440"
			/>
			<line
				className="hero-line hero-line--signal hero-line--s4"
				x1="200"
				y1="560"
				x2="1240"
				y2="560"
				pathLength="1440"
			/>
		</svg>
	</div>
);

const GITHUB_URL = 'https://github.com/public-ui/kolibri';

/*
 * Rechte Hero-Spalte: ein echtes KoliBri-Element samt Code – die Seite zeigt,
 * was sie verspricht, statt es nur zu beschreiben.
 */
const HeroDemo: FunctionComponent = () => {
	const label = translate({ id: 'custom.home.compare-field-label', message: 'E-Mail-Adresse' });
	const hint = translate({ id: 'custom.home.compare-field-hint', message: 'Für die Eingangsbestätigung' });
	const code = `<kol-input-email
  _label="${label}"
  _hint="${hint}"
  _required
></kol-input-email>`;

	return (
		<div className="grid min-w-0 overflow-hidden rounded-2xl bg-white text-left text-[#1f2937] shadow-2xl">
			<CodeBlock language="html" className="homepage-code m-0">
				{code}
			</CodeBlock>
			<div className="p-6">
				<KolInputEmail _label={label} _hint={hint} _required />
			</div>
		</div>
	);
};

const HomepageHeader: FunctionComponent = () => (
	<header className="hero-lines-wrap bg-gradient-to-b from-[#003a5c] to-[#02243c] text-white">
		<HeroLines />
		<div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
			<div className="grid justify-items-start gap-6">
				<p className="m-0 inline-flex items-center gap-2 rounded-full border border-solid border-[#4f7fa8] px-4 py-2 text-sm font-semibold text-[#dcebf8]">
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#f5c451"
						strokeWidth="2"
						aria-hidden="true"
					>
						<circle cx="12" cy="9" r="6" />
						<path d="M8.5 14 L7 22 L12 19 L17 22 L15.5 14" />
					</svg>
					{translate({
						id: 'custom.home.award',
						message: '1. Platz Open Source Wettbewerb 2026 · Kategorie Transformation',
					})}
				</p>
				<Heading as="h1" className="m-0 text-4xl font-extrabold leading-tight text-white md:text-6xl">
					{translate({
						id: 'custom.home.hero-heading',
						message: 'Die Elemente, die HTML fehlen.',
					})}
				</Heading>
				<p className="m-0 max-w-xl text-lg text-[#cfe2f3] md:text-xl">
					{translate({
						id: 'custom.home.hero-text',
						message:
							'KoliBri ist eine Bibliothek aus Web Components mit eingebauter Barrierefreiheit – nach WCAG 2.1 und EN 301 549, für jedes Framework, frei nutzbar unter der EUPL 1.2.',
					})}
				</p>
				<p className="m-0 text-[#a9c8e6]">
					{translate({
						id: 'custom.home.hero-publisher',
						message: 'Open Source aus dem Informationstechnikzentrum Bund (ITZBund)',
					})}
				</p>
			</div>
			<HeroDemo />
		</div>
	</header>
);

/*
 * Handlungsaufforderungen und Kennzahlen direkt unter dem Banner. Die Buttons stehen
 * bewusst auf weißem Grund (siehe fix(a11y) „Hero-Buttons auf weißen Grund").
 */
const HomepageActions: FunctionComponent = () => {
	const firstStepsHref = useInternalHref('/docs/get-started/first-steps');
	const componentsHref = useInternalHref('/docs/components');

	return (
		<section
			className="border-0 border-b border-solid border-[#d7e3ec] bg-white text-[#1f2937]"
			aria-label={translate({ id: 'custom.home.actions-label', message: 'Einstieg' })}
		>
			<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-8">
				<div className="flex flex-wrap gap-4">
					<KolLinkButton
						_href={firstStepsHref}
						_icons={{ right: 'kolicon-chevron-right' }}
						_label={translate({ id: 'custom.home.cta-start', message: 'In 5 Minuten starten' })}
						_variant="primary"
					/>
					<KolLinkButton
						_href={componentsHref}
						_label={translate({ id: 'custom.home.cta-components', message: 'Komponenten ansehen' })}
					/>
				</div>
				<ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-2 p-0 text-[#42576e]">
					<li>
						<strong className="text-[#003a5c]">50+</strong>{' '}
						{translate({ id: 'custom.home.fact-components', message: 'Komponenten' })}
					</li>
					<li>
						<strong className="text-[#003a5c]">60+</strong>{' '}
						{translate({ id: 'custom.home.fact-projects', message: 'Projekte' })}
					</li>
					<li>
						<strong className="text-[#003a5c]">WCAG 2.1 · EN 301 549 · BITV 2.0</strong>
					</li>
					<li>
						<strong className="text-[#003a5c]">EUPL 1.2</strong> ·{' '}
						{translate({ id: 'custom.home.fact-license', message: 'ohne Lizenzgebühr' })}
					</li>
					<li>
						{translate({
							id: 'custom.home.fact-frameworks',
							message: 'React · Angular · Vue · Solid · Preact · ohne Framework',
						})}
					</li>
				</ul>
			</div>
		</section>
	);
};

type Fact = {
	value: string;
	text: string;
};

const ProblemSection: FunctionComponent = () => {
	const facts: Fact[] = [
		{
			value: translate({ id: 'custom.home.problem-public-value', message: '0 von 7.508' }),
			text: translate({
				id: 'custom.home.problem-public-text',
				message:
					'geprüften Websites und Apps von Bund, Ländern und Kommunen erfüllen alle Anforderungen nach EN 301 549 und BITV 2.0 (Prüfzeitraum 2022–2024).',
			}),
		},
		{
			value: '95,9\u00a0%',
			text: translate({
				id: 'custom.home.problem-web-text',
				message:
					'der eine Million meistbesuchten Startseiten fallen schon beim automatischen WCAG-Test durch – im Schnitt mit 56 Fehlern pro Seite.',
			}),
		},
	];

	return (
		<section className="bg-[#eef5fa] text-[#1f2937]">
			<div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:py-24">
				<Heading as="h2" className="m-0 text-3xl font-bold leading-tight text-[#003a5c] md:text-4xl">
					{translate({
						id: 'custom.home.problem-heading',
						message: 'Barrierefreiheit ist Pflicht – erfüllt wird sie selten.',
					})}
				</Heading>
				<div className="grid gap-6 md:grid-cols-2">
					{facts.map(({ value, text }) => (
						<p key={value} className="m-0 grid content-start gap-3 rounded-2xl bg-white p-7 text-lg">
							<strong className="text-5xl font-extrabold leading-none text-[#003a5c] md:text-6xl">{value}</strong>
							<span>{text}</span>
						</p>
					))}
				</div>
				<p className="m-0 max-w-3xl text-lg">
					{translate({
						id: 'custom.home.problem-text',
						message:
							'Das sind keine Randfälle, sondern Menschen: wer nur per Tastatur bedient, wer jede Seite hört, wer sich in grauen Tabs verliert. Viele Komponentenbibliotheken setzen eher auf Design als auf Barrierefreiheit – also wird sie in jedem Projekt neu umgesetzt und getestet, oft spät und uneinheitlich.',
					})}
				</p>
				<ul className="m-0 grid list-none gap-1 p-0 text-sm text-[#42576e]">
					<li>
						{translate({
							id: 'custom.home.problem-source-public',
							message:
								'Quelle: Bericht der Bundesrepublik Deutschland an die EU-Kommission gemäß Art. 8 RL (EU) 2016/2102, BFIT-Bund, März 2025',
						})}
					</li>
					<li>
						{translate({ id: 'custom.home.problem-source', message: 'Quelle:' })}{' '}
						<KolLink _href="https://webaim.org/projects/million/" _label="WebAIM Million 2026" _target="webaim" />
					</li>
				</ul>
			</div>
		</section>
	);
};

type Audience = {
	heading: string;
	text: string;
	label: string;
	href: string;
};

const AudienceSection: FunctionComponent = () => {
	const audiences: Audience[] = [
		{
			heading: translate({ id: 'custom.home.audience-decision-heading', message: 'Für Entscheidende' }),
			text: translate({
				id: 'custom.home.audience-decision-text',
				message:
					'Barrierefreiheit nach BGG, BITV 2.0 und EN 301 549 als Grundlage statt als Nachbesserung – mit weniger Entwicklungs- und Testaufwand, ohne Lizenzkosten und ohne Herstellerbindung.',
			}),
			label: translate({ id: 'custom.home.audience-decision-link', message: 'Servicestandard und BITV' }),
			href: useInternalHref('/docs/servicestandard'),
		},
		{
			heading: translate({ id: 'custom.home.audience-dev-heading', message: 'Für Entwickelnde' }),
			text: translate({
				id: 'custom.home.audience-dev-text',
				message:
					'Web Components direkt oder über Adapter für React, Angular, Vue, Solid und Preact einsetzen – installiert in wenigen Minuten.',
			}),
			label: translate({ id: 'custom.home.audience-dev-link', message: 'Erste Schritte' }),
			href: useInternalHref('/docs/get-started/first-steps'),
		},
		{
			heading: translate({ id: 'custom.home.audience-design-heading', message: 'Für Designende' }),
			text: translate({
				id: 'custom.home.audience-design-text',
				message:
					'Eigene Styleguides als Theme umsetzen: mit dem Theme-Template oder dem Theme-Designer, ein Theme für alle Anwendungen.',
			}),
			label: translate({ id: 'custom.home.audience-design-link', message: 'Styling & Design' }),
			href: useInternalHref('/docs/concepts/styling/theming'),
		},
	];

	return (
		<section className="bg-white text-[#1f2937]">
			<div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-24">
				<Heading as="h2" className="m-0 text-3xl font-bold text-[#003a5c] md:text-4xl">
					{translate({ id: 'custom.home.audience-heading', message: 'Der passende Einstieg für Ihre Rolle' })}
				</Heading>
				<div className="grid gap-8 md:grid-cols-3">
					{audiences.map(({ heading, text, label, href }) => (
						<div
							key={heading}
							className="grid content-between justify-items-start gap-4 border-0 border-t-4 border-solid border-[#003a5c] pt-6"
						>
							<div className="grid gap-3">
								<Heading as="h3" className="m-0 text-2xl font-bold text-[#003a5c]">
									{heading}
								</Heading>
								<p className="m-0 text-lg">{text}</p>
							</div>
							<KolLinkButton _href={href} _label={label} />
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

const ImagefilmSection: FunctionComponent = () => {
	const narratedVideoUrl = useBaseUrl('/imagefilm/vorlesefassung.mp4');
	const narratedTrackUrl = useBaseUrl('/imagefilm/vorlesefassung.vtt');
	const narratedPosterUrl = useBaseUrl('/imagefilm/vorlesefassung-poster.png');

	return (
		<section className="bg-[#02243c] text-white">
			<div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[2fr_3fr]">
				<div className="grid justify-items-start gap-4">
					<p className="m-0 text-sm font-bold uppercase tracking-[0.14em] text-[#a9c8e6]">
						{translate({ id: 'custom.home.imagefilm-kicker', message: 'Imagefilm · rund 6 Minuten' })}
					</p>
					<Heading as="h2" className="m-0 text-3xl font-bold leading-tight text-white">
						{translate({
							id: 'custom.home.imagefilm-heading',
							message: '„Wir schreiben HTML nicht um. Wir schreiben es zu Ende.“',
						})}
					</Heading>
					<p className="m-0 text-lg text-[#cfe2f3]">
						{translate({
							id: 'custom.imagefilm-narrated-description',
							message:
								'Der Imagefilm als Vorlesefassung: Eine Stimme liest jede Folie vor, beschreibt das Dargestellte und blendet Untertitel ein.',
						})}
					</p>
					<p className="m-0">
						{/* Plain <a> for a file download – Docusaurus <Link> is for SPA navigation only. */}
						{/* eslint-disable-next-line @docusaurus/no-html-links */}
						<a href={narratedTrackUrl} className="font-semibold text-white underline">
							{translate({
								id: 'custom.imagefilm-narrated-captions-download',
								message: 'Untertiteldatei herunterladen (WebVTT)',
							})}
						</a>
					</p>
				</div>
				<div className="imagefilm-frame relative">
					<video
						controls
						preload="metadata"
						poster={narratedPosterUrl}
						width={1920}
						height={1080}
						aria-label={translate({
							id: 'custom.imagefilm-narrated-video-label',
							message: 'KoliBri Imagefilm als Vorlesefassung mit Untertiteln',
						})}
						className="block h-auto w-full rounded-2xl bg-[#05244a] shadow-xl"
					>
						<source src={narratedVideoUrl} type="video/mp4" />
						<track
							src={narratedTrackUrl}
							kind="captions"
							srcLang="de"
							label={translate({
								id: 'custom.imagefilm-narrated-track-label',
								message: 'Deutsch',
							})}
							default
						/>
						{translate({
							id: 'custom.imagefilm-narrated-download',
							message: 'Ihr Browser kann dieses Video nicht wiedergeben.',
						})}{' '}
						{/* Plain <a> for a file download – Docusaurus <Link> is for SPA navigation only. */}
						{/* eslint-disable-next-line @docusaurus/no-html-links */}
						<a href={narratedVideoUrl}>
							{translate({
								id: 'custom.imagefilm-narrated-download-label',
								message: 'Video herunterladen (MP4)',
							})}
						</a>
					</video>
				</div>
			</div>
		</section>
	);
};

const StandardSection: FunctionComponent = () => (
	<section className="bg-white text-[#1f2937]">
		<div className="mx-auto grid max-w-6xl justify-items-center gap-6 px-6 py-16 text-center md:py-20">
			<div className="flex items-center gap-6">
				<ITZLogo
					style={{
						display: 'block',
						width: '150px',
					}}
				/>
				<KolKolibri
					_labeled={false}
					style={{
						display: 'block',
						width: '80px',
					}}
				/>
			</div>
			<Heading as="h2" className="m-0 text-2xl font-bold text-[#003a5c] md:text-3xl">
				{translate({
					id: 'custom.accessible-standard',
					message: 'Barrierefreier Standard',
				})}
			</Heading>
			<p className="m-0 max-w-3xl text-lg">
				<KoliBriAbbr />{' '}
				{translate({
					id: 'custom.homepage-message-part-1',
					message: 'und wurde vom',
				})}{' '}
				<strong>
					<KolLink _href="https://itzbund.de" _label="Informationstechnikzentrum Bund" _target="itzbund"></KolLink>
				</strong>{' '}
				{translate({
					id: 'custom.homepage-message-part-2',
					message: 'Open Source zur Wiederverwendung und Weiterentwicklung freigegeben.',
				})}
			</p>
		</div>
	</section>
);

const ClosingSection: FunctionComponent = () => {
	const firstStepsHref = useInternalHref('/docs/get-started/first-steps');

	return (
		<section className="bg-[#eef5fa] text-[#1f2937]">
			<div className="mx-auto grid max-w-4xl justify-items-center gap-5 px-6 py-16 text-center md:py-24">
				<Heading as="h2" className="m-0 text-3xl font-bold text-[#003a5c] md:text-5xl">
					{translate({
						id: 'custom.home.closing-heading',
						message: 'Einmal barrierefrei entwickelt – für alle nutzbar.',
					})}
				</Heading>
				<p className="m-0 text-lg">
					{translate({
						id: 'custom.home.closing-text',
						message:
							'Nachrüsten ist die teuerste Barrierefreiheit. Starten Sie mit Elementen, die die Regeln schon kennen.',
					})}
				</p>
				<div className="flex flex-wrap justify-center gap-4">
					<KolLinkButton
						_href={firstStepsHref}
						_icons={{ right: 'kolicon-chevron-right' }}
						_label={translate({ id: 'custom.home.cta-start', message: 'In 5 Minuten starten' })}
						_variant="primary"
					/>
					<KolLinkButton
						_href={GITHUB_URL}
						_target="kolibri-github"
						_label={translate({ id: 'custom.home.reason-license-link', message: 'Quellcode auf GitHub' })}
					/>
				</div>
			</div>
		</section>
	);
};

export default function Homepage(): ReactElement {
	return (
		<Layout
			title={translate({
				id: 'custom.subtitle',
			})}
			description={translate({
				id: 'custom.home.meta-description',
				message:
					'KoliBri ist eine barrierefreie Web-Component-Bibliothek nach WCAG 2.1, EN 301 549 und BITV 2.0 – für jedes Framework, Open Source aus dem ITZBund.',
			})}
		>
			<HomepageHeader />

			<main>
				<HomepageActions />
				<ProblemSection />
				<HomepageCodeComparison />
				<HomepageFeatures />
				<AudienceSection />
				<ImagefilmSection />
				<StandardSection />
				<ClosingSection />
			</main>
		</Layout>
	);
}
