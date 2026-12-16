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

/**
 * Fließtext für das Beispiel: Die Langform steht beim ersten Auftreten im Text, danach genügt die Abkürzung.
 */
const getExampleText = () => ({
	before: translate({ id: 'preview.component.abbr.example.before' }),
	between: translate({ id: 'preview.component.abbr.example.between' }),
	after: translate({ id: 'preview.component.abbr.example.after' }),
});

const AbbrPreview = (props: PreviewDefaults<AbbrPreviewProps>) => {
	// Der feste Fließtext passt nur zur Standard-Abkürzung. Im Beispiel sind keine Eigenschaften änderbar; setzt eine Seite
	// eigene Werte, wird die Abkürzung ohne Fließtext gezeigt.
	const defaultSlot = translate({ id: 'preview.component.abbr.slot' });
	const exampleText = React.useMemo(
		() =>
			props.context === 'example' &&
			(props.initialProps?._slot ?? defaultSlot) === defaultSlot &&
			!props.initialProps?._label
				? getExampleText()
				: undefined,
		[props.context, props.initialProps, defaultSlot]
	);

	// Standard-Langform nur im Playground: Das Beispiel zeigt die Abkürzung ohne optionale Felder, Feature-Abschnitte setzen `_label` selbst.
	const defaultProps = React.useMemo<AbbrPreviewProps>(
		() => ({
			...(props.context === 'playground' ? { _label: translate({ id: 'preview.component.abbr.label' }) } : {}),
			_slot: defaultSlot,
		}),
		[props.context, defaultSlot]
	);

	const sourceFormatter = exampleText
		? ({ _slot }: AbbrPreviewProps) => {
				const abbr = `<KolAbbr>${_slot ?? ''}</KolAbbr>`;
				return `<p>\n  ${exampleText.before}${abbr}${exampleText.between}${abbr}${exampleText.after}\n</p>`;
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
				if (!exampleText) {
					return abbr;
				}
				return (
					<p>
						{exampleText.before}
						{abbr}
						{exampleText.between}
						{abbr}
						{exampleText.after}
					</p>
				);
			}}
		</Preview>
	);
};

export default AbbrPreview;
