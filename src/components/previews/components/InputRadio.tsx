import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	MsgProperty,
	RadioOptionsProperty,
	InfoPopoverProperty,
	SingleChoiceProperty,
	orientationOptions,
} from '../properties';
import type { JSX, SelectOption } from '@public-ui/components';
import { KolInputRadio, KolInputText } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const InputRadioPreview = (props: PreviewDefaults<JSX.KolInputRadio>) => {
	const defaultProps = React.useMemo<JSX.KolInputRadio>(
		() => ({
			_label: translate({ id: 'preview.component.input-radio.label' }),
			_options: [
				{ label: translate({ id: 'preview.component.input-radio.options.mr', message: 'Herr' }), value: 'Herr' },
				{ label: translate({ id: 'preview.component.input-radio.options.ms', message: 'Frau' }), value: 'Frau' },
				{ label: translate({ id: 'preview.component.input-radio.options.company', message: 'Firma' }), value: 'Firma' },
			] satisfies SelectOption<string>[],
		}),
		[]
	);

	return (
		<Preview<JSX.KolInputRadio>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_options: <RadioOptionsProperty label="Options" />,
				_orientation: <SingleChoiceProperty label="Orientation" defaultValue="vertical" options={orientationOptions} />,
				_hint: <KolInputText _label="Hint" />,
				_name: <KolInputText _label="Name" />,
				_msg: <MsgProperty label="Message" />,
				_hideMsg: <BooleanProperty label="Hide Message" />,
				_infoPopover: <InfoPopoverProperty label="Info Popover"></InfoPopoverProperty>,
				_disabled: <BooleanProperty label="Disabled" />,
				_required: <BooleanProperty label="Required" />,
				_touched: <BooleanProperty label="Touched" />,
				_hideLabel: <BooleanProperty label="Hide Label" />,
			}}
			componentName="KolInputRadio"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => <KolInputRadio _touched {...componentProps} />}
		</Preview>
	);
};

export default InputRadioPreview;
