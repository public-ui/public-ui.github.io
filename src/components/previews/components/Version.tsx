import React from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolVersion } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const VersionPreview: React.FC<PreviewDefaults<JSX.KolVersion>> = (props) => {
	const defaultProps = React.useMemo<JSX.KolVersion>(
		() => ({
			_label: translate({ id: 'preview.component.version.label' }),
		}),
		[]
	);

	/*
	 * KolVersion nur im Browser rendern: Beim Hydrieren wird das vorgerenderte Element definiert, bevor
	 * React die Props setzt. kol-version rendert dann ohne _label und wirft.
	 */
	return (
		<Preview<JSX.KolVersion>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
			}}
			componentName="KolVersion"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => <BrowserOnly>{() => <KolVersion {...componentProps} />}</BrowserOnly>}
		</Preview>
	);
};

export default VersionPreview;
