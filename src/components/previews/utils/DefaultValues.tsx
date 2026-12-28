import { translate } from '@docusaurus/Translate';
import type { JSX, Option, TabButtonProps, ToolbarItemsPropType, W3CInputValue } from '@public-ui/components';
import type { AccordionMultiplePreviewProps } from '../components/AccordionMultiple';

export const ComboboxSuggestionsDefault: W3CInputValue[] = [
	'JavaScript',
	'Python',
	'SQL',
	'TypeScript',
	'Java',
	'C#',
	'C++',
	'C',
	'PHP',
	'Go',
];

export const SelectOptionsDefault: Option<string>[] = [
	{ label: 'Baden-Württemberg', value: 'BW' },
	{ label: 'Bayern', value: 'BY' },
	{ label: 'Berlin', value: 'BE' },
	{ label: 'Brandenburg', value: 'BB' },
	{ label: 'Bremen', value: 'HB' },
	{ label: 'Hamburg', value: 'HH' },
	{ label: 'Hessen', value: 'HE' },
	{ label: 'Mecklenburg-Vorpommern', value: 'MV' },
	{ label: 'Niedersachsen', value: 'NI' },
	{ label: 'Nordrhein-Westfalen', value: 'NW' },
	{ label: 'Rheinland-Pfalz', value: 'RP' },
	{ label: 'Saarland', value: 'SL' },
	{ label: 'Sachsen', value: 'SN' },
	{ label: 'Sachsen-Anhalt', value: 'ST' },
	{ label: 'Schleswig-Holstein', value: 'SH' },
	{ label: 'Thüringen', value: 'TH' },
];

export const NavLinksDefault: JSX.KolNav['_links'] = [
	{
		_href: '#/',
		_icons: 'kolicon-kolibri',
		_label: translate({ id: 'preview.component.nav.links.item-1', message: '1. Menüpunkt' }),
		_active: true,
	},
	{
		_icons: 'kolicon-house',
		_label: translate({ id: 'preview.component.nav.links.item-2', message: '2. Menüpunkt' }),
		_children: [
			{
				_href: '#/1',
				_icons: 'kolicon-house',
				_label: translate({ id: 'preview.component.nav.links.item-2-1', message: '2.1. Untermenüpunkt' }),
			},
			{
				_href: '#/2',
				_icons: 'kolicon-house',
				_label: translate({ id: 'preview.component.nav.links.item-2-2', message: '2.2. Untermenüpunkt' }),
			},
		],
	},
	{
		_icons: 'kolicon-house',
		_label: translate({ id: 'preview.component.nav.links.item-3', message: '3. Menüpunkt' }),
		_href: '#/',
	},
	{
		_icons: 'kolicon-cogwheel',
		_label: translate({ id: 'preview.component.nav.links.item-4', message: '4. Menüpunkt' }),
		_children: [
			{
				_href: '#/1',
				_icons: 'kolicon-house',
				_label: translate({ id: 'preview.component.nav.links.item-4-1', message: '4.1. Untermenüpunkt' }),
			},
			{
				_href: '#/2',
				_icons: 'kolicon-house',
				_label: translate({ id: 'preview.component.nav.links.item-4-2', message: '4.2. Untermenüpunkt' }),
			},
		],
	},
];

export const ToolbarItemsDefault: ToolbarItemsPropType = [
	{
		type: 'button',
		_label: 'Back',
		_hideLabel: true,
		_icons: 'kolicon-chevron-left',
	},
	{
		type: 'button',
		_label: 'Next',
		_hideLabel: true,
		_icons: 'kolicon-chevron-right',
	},
	{
		type: 'button',
		_label: 'Button',
	},
	{
		type: 'hr',
	},
	{
		type: 'link',
		_href: '#',
		_label: 'Link',
	},
];

export const TabDefault: TabButtonProps[] = [
	{ _label: 'Tab 1', _icons: 'kolicon-house' },
	{ _label: 'Tab 2', _disabled: true },
	{ _label: 'Tab 3' },
	{ _label: 'Tab 4' },
	{ _label: 'Tab 5' },
];

export const AccordionMultipleDefault: AccordionMultiplePreviewProps = {
	_accordions: [
		{
			_label: translate({ id: 'preview.component.accordion-multiple.spring.label', message: 'Der Frühling' }),
			_open: true,
			_slot: translate({
				id: 'preview.component.accordion-multiple.spring.content',
				message:
					'Das Frühjahr bringt den Übergang vom Winter zum Sommer. Die Temperaturen steigen langsam, die Tage werden länger, und die Natur erwacht aus dem Winterschlaf: Pflanzen beginnen zu blühen, Bäume treiben neue Knospen, und viele Tierarten aktivieren ihre Fortpflanzungszyklen. Typisch sind wechselhaftes Wetter mit warmen sonnigen Phasen und kühleren Regentagen.',
			}),
		},
		{
			_label: translate({ id: 'preview.component.accordion-multiple.summer.label', message: 'Der Sommer' }),
			_open: false,
			_slot: translate({
				id: 'preview.component.accordion-multiple.summer.content',
				message:
					'Der Sommer ist die wärmste Jahreszeit mit längsten Tagen und kürzesten Nächten. Die Sonne steht höher am Himmel, was zu intensiverer Einstrahlung führt. Temperaturen erreichen ihre Höchstwerte, Niederschläge treten oft als kurze Gewitter statt als langanhaltender Regen auf. Es ist die Hauptsaison für Vegetation und landwirtschaftliches Wachstum.',
			}),
		},
		{
			_label: translate({ id: 'preview.component.accordion-multiple.autumn.label', message: 'Der Herbst' }),
			_open: false,
			_slot: translate({
				id: 'preview.component.accordion-multiple.autumn.content',
				message:
					'Im Herbst nimmt die Tageslänge deutlich ab, die Temperaturen fallen allmählich. Laubbäume verlieren ihr grünes Blattwerk durch die verkürzte Photosyntheseperiode, was zu charakteristischen Braun- und Gelbtönen führt. Die Erntezeit für viele Kulturpflanzen liegt in dieser Jahreszeit. Nebel und spätere Sonnenaufgänge werden häufiger.',
			}),
		},
		{
			_label: translate({ id: 'preview.component.accordion-multiple.winter.label', message: 'Der Winter' }),
			_open: false,
			_slot: translate({
				id: 'preview.component.accordion-multiple.winter.content',
				message:
					'Die kalte Jahreszeit mit den kürzesten Tagen und längsten Nächten. Die niedrige Sonnenposition sorgt für geringe Einstrahlungsintensität. Temperaturen fallen unter den Gefrierpunkt, was in vielen Regionen Schnee und Eis ermöglicht. Pflanzen ruhen, viele Tiere halten Winterruhe oder migrieren. Die natürliche Lichtverfügbarkeit ist am geringsten.',
			}),
		},
	],
};
