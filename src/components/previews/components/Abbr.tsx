import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolAbbr } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

interface AbbrPreviewProps extends JSX.KolAbbr {
	_slot?: string;
}

type AbbrPreviewDefaults = PreviewDefaults<AbbrPreviewProps> & {
	/**
	 * Fließtext um die Abkürzung. Jedes `{abbr}` wird durch die Komponente ersetzt.
	 * Ohne Angabe wird die Abkürzung allein gezeigt.
	 */
	text?: string;
};

const ABBR_PLACEHOLDER = '{abbr}';

/**
 * Fließtext für das Beispiel: Die Langform steht beim ersten Auftreten im Text, danach genügt die Abkürzung.
 */
const getExampleText = () =>
	[
		translate({ id: 'preview.component.abbr.example.before' }),
		translate({ id: 'preview.component.abbr.example.between' }),
		translate({ id: 'preview.component.abbr.example.after' }),
	].join(ABBR_PLACEHOLDER);

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const AbbrPreview = (props: AbbrPreviewDefaults) => {
	// Der Beispieltext passt nur zur Standard-Abkürzung. Setzt eine Seite eigene Werte, wird die Abkürzung ohne Fließtext gezeigt.
	const defaultSlot = translate({ id: 'preview.component.abbr.slot' });
	const text = React.useMemo(() => {
		if (props.text !== undefined) {
			return props.text;
		}
		const usesDefaults = (props.initialProps?._slot ?? defaultSlot) === defaultSlot && !props.initialProps?._label;
		return props.context === 'example' && usesDefaults ? getExampleText() : undefined;
	}, [props.text, props.context, props.initialProps, defaultSlot]);

	// Standard-Langform nur im Playground: Das Beispiel zeigt die Abkürzung ohne optionale Felder, Feature-Abschnitte setzen `_label` selbst.
	const defaultProps = React.useMemo<AbbrPreviewProps>(
		() => ({
			...(props.context === 'playground' ? { _label: translate({ id: 'preview.component.abbr.label' }) } : {}),
			_slot: defaultSlot,
		}),
		[props.context, defaultSlot]
	);

	const sourceFormatter = text
		? ({ _label, _slot }: AbbrPreviewProps) => {
				const label = typeof _label === 'string' && _label !== '' ? ` _label="${escapeAttribute(_label)}"` : '';
				const abbr = `<KolAbbr${label}>${_slot ?? ''}</KolAbbr>`;
				return `<p>\n  ${text.split(ABBR_PLACEHOLDER).join(abbr)}\n</p>`;
		  }
		: undefined;

	return (
		<Preview<AbbrPreviewProps>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_slot: <KolInputText _label="Abbreviation" />,
			}}
			componentName="KolAbbr"
			layout={PreviewLayout.CENTERED}
			slotKey="_slot"
			sourceFormatter={sourceFormatter}
		>
			{(props) => {
				// The slot accepts plain text only: slotted elements break the abbreviation.
				const { _slot, ...abbrProps } = props;
				const abbr = (
					<KolAbbr {...abbrProps} className="">
						{_slot ?? ''}
					</KolAbbr>
				);
				if (!text) {
					return abbr;
				}
				const parts = text.split(ABBR_PLACEHOLDER);
				return (
					<p>
						{parts.map((part, index) => (
							<React.Fragment key={index}>
								{part}
								{index < parts.length - 1 ? abbr : null}
							</React.Fragment>
						))}
					</p>
				);
			}}
		</Preview>
	);
};

export default AbbrPreview;
