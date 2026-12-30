import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import { BooleanProperty, IconsProperty, MsgProperty, SmartButtonProperty, SuggestionsProperty } from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputNumber, KolInputText, KolSelect } from '@public-ui/react';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';
import InfoPopoverProperty from '../properties/InfoPopoverProperty';

const InputTextPreview = (props: PreviewDefaults<JSX.KolInputText>) => {
	const defaultProps = React.useMemo<JSX.KolInputText>(
		() => ({
			_label: translate({ id: 'preview.component.input-text.label' }),
		}),
		[]
	);

	return (
		<Preview<JSX.KolInputText>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_type: (
					<KolSelect
						_label="Type"
						_options={[
							{ label: 'text', value: 'text' },
							{ label: 'search', value: 'search' },
							{ label: 'tel', value: 'tel' },
							{ label: 'url', value: 'url' },
						]}
					/>
				),
				_placeholder: <KolInputText _label="Placeholder" />,
				_value: <KolInputText _label="Value" />,
				_hint: <KolInputText _label="Hint" />,
				_icons: <IconsProperty label="Icons" directions={['right', 'left']} />,
				_accessKey: <KolInputText _label="Access Key" />,
				_name: <KolInputText _label="Name" />,
				_msg: <MsgProperty label="Message" />,
				_infoPopover: <InfoPopoverProperty label="Info Popover"></InfoPopoverProperty>,
				_hideMsg: <BooleanProperty label="Hide Message" />,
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
				_hasCounter: <BooleanProperty label="Has Counter" />,
				_autoComplete: <KolInputText _label="Auto Complete" />,
				_spellCheck: <BooleanProperty label="Spell Check" />,
				_suggestions: <SuggestionsProperty label="Suggestions" />,
				_disabled: <BooleanProperty label="Disabled" />,
				_readOnly: <BooleanProperty label="Read Only" />,
				_required: <BooleanProperty label="Required" />,
				_touched: <BooleanProperty label="Touched" />,
				_hideLabel: <BooleanProperty label="Hide Label" />,
				_smartButton: (
					<SmartButtonProperty label="Smart Button" buttonLabel="Smart button label" buttonIcon="kolicon-kolibri" />
				),
			}}
			componentName="KolInputText"
			layout={PreviewLayout.CENTERED}
		>
			{(props) => <KolInputText _touched {...props} />}
		</Preview>
	);
};

export default InputTextPreview;
