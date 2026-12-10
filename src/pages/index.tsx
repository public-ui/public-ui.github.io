import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { KolKolibri, KolLink, KolLinkButton } from '@public-ui/react-v19';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import type { FunctionComponent, ReactElement } from 'react';
import React from 'react';
import { KoliBriAbbr } from '../components/KoliBriAbbr';
import { ITZLogo } from '@site/src/components/ITZLogo';
import { useDocsVersion } from '@site/src/shares/version';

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

/*
 * Schwebende HTML-Elemente im Hero-Raum: die Produkt-Metapher „Die Elemente,
 * die HTML fehlen" — Tag-Chips treiben langsam wie Satelliten durch die
 * Perspektiv-Ebene. Rein dekorativ (aria-hidden), Chorea in homepage-lines.css.
 */
const FLOATING_TAGS = ['<button>', '<input>', '<select>', '<table>', '<a>', '<details>', '<dialog>'];

const HeroFloats: FunctionComponent = () => (
	<div className="hero-floats" aria-hidden="true">
		{FLOATING_TAGS.map((tag, idx) => (
			<span className={`hero-float hero-float--${idx + 1}${idx > 3 ? ' hidden lg:block' : ''}`} key={tag}>
				{tag}
			</span>
		))}
	</div>
);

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

const HomepageHeader: FunctionComponent = () => (
	<header className="hero-lines-wrap bg-gradient-to-b from-[#003a5c] to-[#02243c] text-white">
		<HeroLines />
		<HeroFloats />
		<div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28 grid gap-6 justify-items-center text-center">
			<p className="m-0 text-sm font-semibold uppercase tracking-[0.2em] text-[#8fb9e8]">
				{translate({
					id: 'custom.hero-kicker',
					message: 'Open Source aus dem ITZBund',
				})}
			</p>
			<Heading as="h1" className="m-0 text-4xl font-bold text-white md:text-6xl">
				{translate({
					id: 'custom.title',
				})}
			</Heading>
			<p className="m-0 max-w-3xl text-lg text-[#cfe2f3] md:text-xl">
				{translate({
					id: 'custom.subtitle',
				})}
			</p>
		</div>
	</header>
);

const HomepageButtons: FunctionComponent = () => {
	const docsHref = useBaseUrl('/docs');
	const firstStepsHref = useBaseUrl('/docs/get-started/first-steps');
	const { sampleAppUrl } = useDocsVersion();

	return (
		<div className="grid gap-4 justify-center sm:flex">
			<KolLinkButton
				className="w-72"
				_icons={{
					right: 'kolicon-chevron-right',
				}}
				_href={firstStepsHref}
				_label={translate({
					id: 'custom.get-started-button',
				})}
				_variant="primary"
			></KolLinkButton>
			<KolLinkButton
				className="w-72"
				_icons={{
					right: 'kolicon-version',
				}}
				_href={docsHref}
				_label={translate({
					id: 'custom.documentation-button',
				})}
			></KolLinkButton>
			<KolLinkButton
				className="w-72"
				_href={sampleAppUrl}
				_label={translate({
					id: 'custom.sample-app-button',
				})}
			></KolLinkButton>
		</div>
	);
};

const ImagefilmSection: FunctionComponent = () => {
	const narratedVideoUrl = useBaseUrl('/imagefilm/vorlesefassung.mp4');
	const narratedTrackUrl = useBaseUrl('/imagefilm/vorlesefassung.vtt');
	const narratedPosterUrl = useBaseUrl('/imagefilm/vorlesefassung-poster.png');

	return (
		<section className="bg-white text-[#1f2937]">
			<div className="mx-auto max-w-6xl px-6 pb-12 pt-8 grid justify-items-center gap-8 md:pb-16">
				<HomepageButtons />
				<div className="w-full max-w-4xl text-center">
					<Heading as="h2" className="sr-only">
						{translate({
							id: 'custom.imagefilm-narrated-heading',
							message: 'Imagefilm als Vorlesefassung',
						})}
					</Heading>
					<p className="m-0 text-sm text-[#42576e]">
						{translate({
							id: 'custom.imagefilm-narrated-description',
							message:
								'Der Imagefilm als Vorlesefassung: Eine Stimme liest jede Folie vor, beschreibt das Dargestellte und blendet Untertitel ein.',
						})}
					</p>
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
						className="mt-4 h-auto w-full rounded-2xl bg-[#05244a] shadow-xl"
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
					<p className="m-0 mt-3 text-sm">
						{/* Plain <a> for a file download – Docusaurus <Link> is for SPA navigation only. */}
						{/* eslint-disable-next-line @docusaurus/no-html-links */}
						<a href={narratedTrackUrl}>
							{translate({
								id: 'custom.imagefilm-narrated-captions-download',
								message: 'Untertiteldatei herunterladen (WebVTT)',
							})}
						</a>
					</p>
				</div>
			</div>
		</section>
	);
};

const StandardSection: FunctionComponent = () => (
	<section className="bg-[#eef5fa] text-[#1f2937]" aria-labelledby="standard-heading">
		<div className="mx-auto max-w-6xl px-6 py-16 grid justify-items-center gap-6 text-center md:py-24">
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
			<Heading as="h2" id="standard-heading" className="m-0 text-3xl font-bold text-[#003a5c] md:text-4xl">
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

export default function Homepage(): ReactElement {
	return (
		<Layout
			title={translate({
				id: 'custom.subtitle',
			})}
			description={translate(
				{
					message: 'custom.meta.description',
				},
				{
					name: {
						id: 'KoliBri (Public-UI) ist eine barrierefreie Web Component-Bibliothek für webbasierten Projekte und Design Systeme.',
					},
				}
			)}
		>
			<HomepageHeader />

			<main>
				<ImagefilmSection />
				<StandardSection />
				<HomepageFeatures />
			</main>
		</Layout>
	);
}
