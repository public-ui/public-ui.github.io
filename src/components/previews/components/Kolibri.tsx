import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import { BooleanProperty } from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputColor, KolKolibri } from '@public-ui/react-v19';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const KolibriPreview: React.FC<PreviewDefaults<JSX.KolKolibri>> = (props) => {
	const defaultProps = React.useMemo<JSX.KolKolibri>(
		() => ({
			_color: '#003c78',
			_labeled: true,
		}),
		[]
	);

	return (
		<Preview<JSX.KolKolibri>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_color: <KolInputColor _label="Color" />,
				_labeled: <BooleanProperty label="Labeled" />,
			}}
			componentName="KolKolibri"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => (
				<div style={{ width: '12rem' }}>
					<KolKolibri {...componentProps} />
				</div>
			)}
		</Preview>
	);
};

export default KolibriPreview;
