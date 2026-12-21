import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	IconsProperty,
	SingleChoiceProperty,
	alignOptions,
	variantButtonOptions,
} from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolLinkButton, KolSelect } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const LinkButtonPreview = (props: PreviewDefaults<JSX.KolLinkButton>) => {
	const defaultProps = React.useMemo<JSX.KolLinkButton>(
		() => ({
			_label: translate({ id: 'preview.component.link-button.label' }),
			_href: translate({ id: 'preview.component.link-button.href' }),
			_variant: 'primary',
		}),
		[]
	);

	return (
		<Preview<JSX.KolLinkButton>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_href: <KolInputText _label="Href" />,
				_variant: <SingleChoiceProperty label="Variant" defaultValue="normal" options={variantButtonOptions} />,
				_target: (
					<KolSelect
						_label="Target"
						_options={[
							{ label: '_self', value: '_self' },
							{ label: '_blank', value: '_blank' },
						]}
					/>
				),
				_icons: <IconsProperty label="Icons" />,
				_tooltipAlign: <SingleChoiceProperty label="Tooltip Align" defaultValue="right" options={alignOptions} />,
				_disabled: <BooleanProperty label="Disabled" />,
				_hideLabel: <BooleanProperty label="Hide Label" />,
				_inline: <BooleanProperty label="Inline" />,
				_download: <KolInputText _label="Download" />,
				_accessKey: <KolInputText _label="Access Key" _maxLength={1} />,
				_ariaControls: <KolInputText _label="ARIA Controls" />,
				_ariaCurrentValue: <KolInputText _label="ARIA Current Value" />,
				_ariaDescription: <KolInputText _label="ARIA Description" />,
				_customClass: <KolInputText _label="Custom Class" />,
				_shortKey: <KolInputText _label="Short Key" _maxLength={1} />,
			}}
			componentName="KolLinkButton"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => <KolLinkButton {...componentProps} />}
		</Preview>
	);
};

export default LinkButtonPreview;
