import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	ClampedNumberProperty,
	SingleChoiceProperty,
	alignOptions,
	tabBehaviorOptions,
} from '../properties';
import TabsProperty from '../properties/TabsProperty';
import type { JSX } from '@public-ui/components';
import { KolImage, KolInputText, KolTabs } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults, TabDefault } from '../utils';
import { variantTabsOptions } from '../properties/SingleChoiceProperty';

/** Pflanzen aus der Tabellen-Preview (`TableStateful.tsx`): ein Tab je Pflanze mit Bild und kurzer Beschreibung. */
const getPlants = () => [
	{
		name: translate({ id: 'preview.component.table-stateful.plant.rose' }),
		description: translate({ id: 'preview.component.tabs.plants.rose.description' }),
		image: '/assets/samples/plants/rose.webp',
		imageAlt: translate({ id: 'preview.component.tabs.plants.rose.image-alt' }),
	},
	{
		name: translate({ id: 'preview.component.table-stateful.plant.lavender' }),
		description: translate({ id: 'preview.component.tabs.plants.lavender.description' }),
		image: '/assets/samples/plants/lavender.webp',
		imageAlt: translate({ id: 'preview.component.tabs.plants.lavender.image-alt' }),
	},
	{
		name: translate({ id: 'preview.component.table-stateful.plant.tulip' }),
		description: translate({ id: 'preview.component.tabs.plants.tulip.description' }),
		image: '/assets/samples/plants/tulip.webp',
		imageAlt: translate({ id: 'preview.component.tabs.plants.tulip.image-alt' }),
	},
];

const TabsPreview: React.FC<PreviewDefaults<JSX.KolTabs>> = (props) => {
	const { withBaseUrl } = useBaseUrlUtils();
	// Nur das Beispiel zeigt feste Inhalte. In den übrigen Abschnitten lassen sich Anzahl und Beschriftung der
	// Tabs ändern, dort bleibt der Inhalt allgemein.
	const plants = React.useMemo(() => getPlants(), [props.context]);

	const defaultProps: JSX.KolTabs = React.useMemo(
		() => ({
			_label: plants
				? translate({ id: 'preview.component.tabs.plants.label' })
				: translate({ id: 'preview.component.tabs.label' }),
			_tabs: plants?.map(({ name }) => ({ _label: name })) ?? TabDefault,
			_align: 'top',
		}),
		[plants]
	);

	const initialTabs = props.initialProps?._tabs ?? defaultProps._tabs;
	const [tabCount, setTabCount] = React.useState<number>(Array.isArray(initialTabs) ? initialTabs.length : 0);

	const handleTabsChange = (_event: Event, value: unknown) => {
		if (Array.isArray(value)) {
			setTabCount(value.length);
		}
	};

	return (
		<Preview<JSX.KolTabs>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_tabs: <TabsProperty label="Tabs" _on={{ onInput: handleTabsChange }} />,
				_align: <SingleChoiceProperty label="Alignment" defaultValue="top" options={alignOptions} />,
				_behavior: (
					<SingleChoiceProperty label="Behavior" defaultValue="select-automatic" options={tabBehaviorOptions} />
				),
				_hasCreateButton: <BooleanProperty label="Create Button" />,
				_selected: <ClampedNumberProperty label="Selected Tab" min={0} max={Math.max(tabCount - 1, 0)} />,
				_variant: <SingleChoiceProperty label="Variant" options={variantTabsOptions} defaultValue="none" />,
			}}
			componentName="KolTabs"
			layout={PreviewLayout.DEFAULT}
		>
			{(componentProps) => {
				const tabs = Array.isArray(componentProps._tabs) ? componentProps._tabs : [];
				return (
					<div className="min-h-72">
						<KolTabs {...componentProps}>
							{tabs.map((_, index) => {
								const plant = plants?.[index];
								return (
									<div key={index} slot={`tab-${index}`}>
										{plant ? (
											<div className="flex flex-wrap items-start gap-4 pt-4">
												<KolImage className="w-64 max-w-full" _src={withBaseUrl(plant.image)} _alt={plant.imageAlt} />
												<p className="m-0 min-w-48 flex-1">{plant.description}</p>
											</div>
										) : (
											`${translate({ id: 'preview.component.tabs.tab-content' })} ${index + 1}`
										)}
									</div>
								);
							})}
						</KolTabs>
					</div>
				);
			}}
		</Preview>
	);
};

export default TabsPreview;
