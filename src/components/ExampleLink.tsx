import type { FC } from 'react';
import React from 'react';
import { translate } from '@docusaurus/Translate';
import { SampleAppLink } from '@site/src/components/SampleAppLink';

interface ComponentProps {
	component: string;
}
export const ExampleLink: FC<ComponentProps> = ({ component }) => {
	return (
		<span>
			<SampleAppLink
				route={component}
				_label={translate({
					id: 'custom.view-component-example',
				})}
			/>
		</span>
	);
};
