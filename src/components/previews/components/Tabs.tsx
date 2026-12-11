import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import { AlignProperty, BooleanProperty, TabBehaviorProperty, VariantProperty } from '../properties';
import TabsProperty from '../properties/TabsProperty';
import type { JSX } from '@public-ui/components';
import { KolImage, KolInputNumber, KolInputText, KolTabs } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults, TabDefault } from '../utils';
import { variantTabsOptions } from '../properties/VariantProperty';

const TabsPreview: React.FC<PreviewDefaults<JSX.KolTabs>> = (props) => {
	const defaultProps: JSX.KolTabs = React.useMemo(
		() => ({
			_label: translate({ id: 'preview.component.tabs.label' }),
			_tabs: TabDefault,
			_align: 'top',
		}),
		[]
	);

	return (
		<Preview<JSX.KolTabs>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_tabs: <TabsProperty label="Tabs" />,
				_align: <AlignProperty label="Alignment" defaultValue="top" />,
				_behavior: <TabBehaviorProperty label="Behavior" />,
				_hasCreateButton: <BooleanProperty label="Create Button" />,
				_selected: <KolInputNumber _label="Selected Tab" _min={0} />,
				_variant: <VariantProperty _label="Variant" defaultValue="" variantOptions={variantTabsOptions} />,
			}}
			componentName="KolTabs"
			layout={PreviewLayout.DEFAULT}
		>
			{(componentProps) => {
				const tabs = Array.isArray(componentProps._tabs) ? componentProps._tabs : [];
				return (
					<div className="min-h-72">
						<KolTabs {...componentProps}>
							{tabs.map((_, index) => (
								<div key={index} slot={`tab-${index}`}>
									<p>{`${translate({ id: 'preview.component.tabs.tab-content' })} ${index + 1}`}</p>
									{index === 0 ? <KolImage _alt="Beispielbild" _loading="lazy" _src="/assets/sample-image.png" /> : ''}
								</div>
							))}
						</KolTabs>
					</div>
				);
			}}
		</Preview>
	);
};

export default TabsPreview;
