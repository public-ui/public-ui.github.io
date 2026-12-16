import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolAbbr } from '@public-ui/react-v19';
import { MultiLineTextProperty } from '../properties';
import { translate } from '@docusaurus/Translate';
import { sanitizeHtml } from '../../../shares/sanitize';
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
				_slot: <MultiLineTextProperty label="Abbreviation" />,
			}}
			componentName="KolAbbr"
			layout={PreviewLayout.CENTERED}
			slotKey="_slot"
		>
			{(props) => {
				const { _slot, ...abbrProps } = props;
				const sanitizedHtml = sanitizeHtml(_slot ?? '');
				return (
					<KolAbbr {...abbrProps} className="">
						<span dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
					</KolAbbr>
				);
			}}
		</Preview>
	);
};

export default AbbrPreview;
