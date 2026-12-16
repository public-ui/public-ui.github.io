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

const AbbrPreview = (props: PreviewDefaults<AbbrPreviewProps>) => {
	const defaultProps = React.useMemo<AbbrPreviewProps>(
		() => ({
			_slot: translate({ id: 'preview.component.abbr.slot' }),
		}),
		[]
	);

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
		>
			{(props) => {
				// The slot accepts plain text only: slotted elements break the abbreviation.
				const { _slot, ...abbrProps } = props;
				return (
					<KolAbbr {...abbrProps} className="">
						{_slot ?? ''}
					</KolAbbr>
				);
			}}
		</Preview>
	);
};

export default AbbrPreview;
