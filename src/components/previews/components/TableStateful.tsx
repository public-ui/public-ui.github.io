import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolHeading, KolInputText, KolSelect, KolTableStateful, KolTextarea } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import { BooleanProperty } from '../properties';
import TableColumnsProperty from '../properties/TableColumnsProperty';
import TableSelectionProperty from '../properties/TableSelectionProperty';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

export type PlantRecord = {
	id: number;
	name: string;
	family: string;
	type: string;
	origin: string;
};

export const usePlantData = (): PlantRecord[] => {
	const plantData = React.useMemo<PlantRecord[]>(
		() => [
			{
				id: 1,
				name: translate({ id: 'preview.component.table-stateful.plant.rose' }),
				family: 'Rosaceae',
				type: translate({ id: 'preview.component.table-stateful.type.shrub' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
				plantStates: [
					{
						type: 'badge',
						_label: 'OK',
						_color: '#66aa88',
					},
				],
			},
			{
				id: 2,
				name: translate({ id: 'preview.component.table-stateful.plant.lavender' }),
				family: 'Lamiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.shrub' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
				plantStates: [
					{
						type: 'badge',
						_label: 'NOK',
						_color: '#aa0000',
					},
				],
			},
			{
				id: 3,
				name: translate({ id: 'preview.component.table-stateful.plant.tulip' }),
				family: 'Liliaceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
			{
				id: 4,
				name: translate({ id: 'preview.component.table-stateful.plant.sunflower' }),
				family: 'Asteraceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.americas' }),
			},
			{
				id: 5,
				name: translate({ id: 'preview.component.table-stateful.plant.orchid' }),
				family: 'Orchidaceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.worldwide' }),
			},
			{
				id: 6,
				name: translate({ id: 'preview.component.table-stateful.plant.cactus' }),
				family: 'Cactaceae',
				type: translate({ id: 'preview.component.table-stateful.type.cactus' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.americas' }),
			},
			{
				id: 7,
				name: translate({ id: 'preview.component.table-stateful.plant.bamboo' }),
				family: 'Poaceae',
				type: translate({ id: 'preview.component.table-stateful.type.grass' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
			{
				id: 8,
				name: translate({ id: 'preview.component.table-stateful.plant.oak' }),
				family: 'Fagaceae',
				type: translate({ id: 'preview.component.table-stateful.type.tree' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
			},
			{
				id: 9,
				name: translate({ id: 'preview.component.table-stateful.plant.cherry-blossom' }),
				family: 'Rosaceae',
				type: translate({ id: 'preview.component.table-stateful.type.tree' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
			{
				id: 10,
				name: translate({ id: 'preview.component.table-stateful.plant.aloe-vera' }),
				family: 'Asphodelaceae',
				type: translate({ id: 'preview.component.table-stateful.type.cactus' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.africa' }),
			},
			{
				id: 11,
				name: translate({ id: 'preview.component.table-stateful.plant.fern' }),
				family: 'Polypodiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.worldwide' }),
			},
			{
				id: 12,
				name: translate({ id: 'preview.component.table-stateful.plant.mint' }),
				family: 'Lamiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.herb' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
			},
			{
				id: 13,
				name: translate({ id: 'preview.component.table-stateful.plant.basil' }),
				family: 'Lamiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.herb' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
			{
				id: 14,
				name: translate({ id: 'preview.component.table-stateful.plant.rosemary' }),
				family: 'Lamiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.shrub' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
			},
			{
				id: 15,
				name: translate({ id: 'preview.component.table-stateful.plant.thyme' }),
				family: 'Lamiaceae',
				type: translate({ id: 'preview.component.table-stateful.type.herb' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
			},
			{
				id: 16,
				name: translate({ id: 'preview.component.table-stateful.plant.ivy' }),
				family: 'Araliaceae',
				type: translate({ id: 'preview.component.table-stateful.type.climber' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.europe' }),
			},
			{
				id: 17,
				name: translate({ id: 'preview.component.table-stateful.plant.chrysanthemum' }),
				family: 'Asteraceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
			{
				id: 18,
				name: translate({ id: 'preview.component.table-stateful.plant.lily' }),
				family: 'Liliaceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.worldwide' }),
			},
			{
				id: 19,
				name: translate({ id: 'preview.component.table-stateful.plant.geranium' }),
				family: 'Geraniaceae',
				type: translate({ id: 'preview.component.table-stateful.type.perennial' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.africa' }),
			},
			{
				id: 20,
				name: translate({ id: 'preview.component.table-stateful.plant.wisteria' }),
				family: 'Fabaceae',
				type: translate({ id: 'preview.component.table-stateful.type.climber' }),
				origin: translate({ id: 'preview.component.table-stateful.origin.asia' }),
			},
		],
		[]
	);
	return plantData;
};

const TableStatefulPreview: React.FC<PreviewDefaults<JSX.KolTableStateful>> = (props) => {
	const plantData = usePlantData();

	const defaultProps = React.useMemo<JSX.KolTableStateful>(
		() => ({
			_label: translate({ id: 'preview.component.table-stateful.label' }),
			_headers: {
				horizontal: [
					[
						{
							key: 'name',
							label: translate({ id: 'preview.component.table-stateful.column.name' }),
						},
						{
							key: 'family',
							label: translate({ id: 'preview.component.table-stateful.column.family' }),
						},
						{
							key: 'type',
							label: translate({ id: 'preview.component.table-stateful.column.type' }),
						},
						{ key: 'origin', label: translate({ id: 'preview.component.table-stateful.column.origin' }) },
					],
				],
			},
			_data: plantData,
			_pagination: { _page: 1, _pageSize: 2, _pageSizeOptions: [2, 5, 10] },
		}),
		[plantData]
	);

	return (
		<Preview<JSX.KolTableStateful>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_headers: <TableColumnsProperty label={translate({ id: 'preview.component.table-stateful.columns.label' })} />,
				_allowMultiSort: <BooleanProperty label="Multisort" />,
				_selection: <TableSelectionProperty label="Selection" />,
				_dataFoot: <KolTextarea _label="dataFoot"></KolTextarea>,
				_paginationPosition: (
					<KolSelect
						_label="PaginationPosition"
						_options={[
							{
								label: translate({ id: 'preview.component.table-stateful.pagination-position.bottom' }),
								value: 'bottom',
							},
							{
								label: translate({ id: 'preview.component.table-stateful.pagination-position.top' }),
								value: 'top',
							},
							{
								label: translate({ id: 'preview.component.table-stateful.pagination-position.both' }),
								value: 'both',
							},
						]}
					></KolSelect>
				),
				_hasSettingsMenu: <BooleanProperty label="HasSettingsMenu" />,
				_loading: <BooleanProperty label="Loading" />,
				_ariaLabelledby: <KolInputText _label="AriaLabelledby" />,
			}}
			componentName="KolTableStateful"
			layout={PreviewLayout.FULL_SIZE}
			hiddenPropsInCode={['_data']}
		>
			{(componentProps) => (
				<div className="w-full h-full overflow-auto">
					{componentProps._ariaLabelledby && (
						<KolHeading id={componentProps._ariaLabelledby} _label={componentProps._label ?? ''} _level={2} />
					)}
					<KolTableStateful {...componentProps} _data={plantData} />
				</div>
			)}
		</Preview>
	);
};

export default TableStatefulPreview;
