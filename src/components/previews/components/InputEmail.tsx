import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	IconsProperty,
	InfoPopoverProperty,
	MsgProperty,
	SmartButtonProperty,
	SuggestionsProperty,
	SingleChoiceProperty,
	alignOptions,
} from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputEmail, KolInputNumber, KolInputText, KolSelect } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const InputEmailPreview = (props: PreviewDefaults<JSX.KolInputEmail>) => {
	const defaultProps = React.useMemo<JSX.KolInputEmail>(
		() => ({
			_label: translate({ id: 'preview.component.input-email.label' }),
		}),
		[]
	);

	return (
		<Preview<JSX.KolInputEmail>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_placeholder: <KolInputText _label="Placeholder" />,
				_value: <KolInputText _label="Value" />,
				_icons: <IconsProperty label="Icons" directions={['right', 'left']} />,
				_accessKey: <KolInputText _label="Access Key" />,
				_name: <KolInputText _label="Name" />,
				_hint: <KolInputText _label="Hint" />,
				_msg: <MsgProperty label="Message" />,
				_infoPopover: <InfoPopoverProperty label="Info Popover"></InfoPopoverProperty>,
				_maxLength: <KolInputNumber _label="Max Length" _min={0} />,
				_maxLengthBehavior: (
					<KolSelect
						_label="Max Length Behavior"
						_options={[
							{ label: 'None', value: '' },
							{ label: 'Soft', value: 'soft' },
							{ label: 'Hard', value: 'hard' },
						]}
					/>
				),
				_autoComplete: <KolInputText _label="Auto Complete" />,
				_multiple: <BooleanProperty label="Multiple" />,
				_suggestions: <SuggestionsProperty label="Suggestions" />,
				_disabled: <BooleanProperty label="Disabled" />,
				_readOnly: <BooleanProperty label="Read Only" />,
				_required: <BooleanProperty label="Required" />,
				_hasCounter: <BooleanProperty label="Has Counter" />,
				_hideLabel: <BooleanProperty label="Hide Label" />,
				_hideMsg: <BooleanProperty label="Hide Message" />,
				_pattern: <KolInputText _label="Pattern" />,
				_shortKey: <KolInputText _label="Short Key" _maxLength={1} />,
				_tooltipAlign: <SingleChoiceProperty label="Tooltip Align" defaultValue="top" options={alignOptions} />,
				_touched: <BooleanProperty label="Touched" />,
				_smartButton: (
					<SmartButtonProperty label="Smart Button" buttonLabel="Smart button label" buttonIcon="kolicon-kolibri" />
				),
			}}
			componentName="KolInputEmail"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => <KolInputEmail _touched {...componentProps} />}
		</Preview>
	);
};

export default InputEmailPreview;
