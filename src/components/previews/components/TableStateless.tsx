import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX, KoliBriTableHeaderCell, KoliBriTableSelectionKeys } from '@public-ui/components';
import type { KoliBriSortDirection, SortEventPayload } from '@public-ui/components/dist/types/schema';
import { KolHeading, KolInputText, KolTableStateless, KolTextarea } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import { BooleanProperty } from '../properties';
import TableSelectionProperty from '../properties/TableSelectionProperty';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';
import type { PlantRecord } from './TableStateful';
import { usePlantData } from './TableStateful';

type TableHeaders = {
	horizontal?: KoliBriTableHeaderCell[][];
	vertical?: KoliBriTableHeaderCell[][];
};

const ROW_COUNT = 6;

const getNextSortDirection = (current?: KoliBriSortDirection): KoliBriSortDirection => {
	switch (current) {
		case 'ASC':
			return 'DESC';
		case 'DESC':
			return 'NOS';
		default:
			return 'ASC';
	}
};

const getInitialSort = (headers: TableHeaders | undefined): SortEventPayload | undefined => {
	const cells = ([] as KoliBriTableHeaderCell[]).concat(...(headers?.horizontal ?? []));
	const cell = cells.find((headerCell) => headerCell.sortDirection === 'ASC' || headerCell.sortDirection === 'DESC');
	return cell?.key && cell.sortDirection ? { key: cell.key, currentSortDirection: cell.sortDirection } : undefined;
};

/**
 * Plays the part of the application: TableStateless only reports clicks on the sort buttons and changed
 * selections, so the preview sorts the rows, updates `sortDirection`, passes the new `selectedKeys` back and keeps
 * the header cells changed in the settings menu.
 */
const ControlledTableStateless: React.FC<{ componentProps: JSX.KolTableStateless; rows: PlantRecord[] }> = ({
	componentProps,
	rows,
}) => {
	const [changedHeaders, setChangedHeaders] = React.useState<TableHeaders | undefined>(undefined);
	const headers = changedHeaders ?? (typeof componentProps._headers === 'object' ? componentProps._headers : undefined);
	const selection = typeof componentProps._selection === 'object' ? componentProps._selection : undefined;

	const [sort, setSort] = React.useState<SortEventPayload | undefined>(() => getInitialSort(headers));
	const [selectedKeys, setSelectedKeys] = React.useState<KoliBriTableSelectionKeys | undefined>(undefined);

	React.useEffect(() => {
		setChangedHeaders(undefined);
		setSort(getInitialSort(typeof componentProps._headers === 'object' ? componentProps._headers : undefined));
	}, [componentProps._headers]);
	React.useEffect(() => setSelectedKeys(undefined), [componentProps._selection]);

	const sortedHeaders = React.useMemo<TableHeaders | undefined>(
		() =>
			headers && {
				...headers,
				horizontal: headers.horizontal?.map((row) =>
					row.map((cell) =>
						typeof cell.sortDirection === 'string'
							? { ...cell, sortDirection: sort && cell.key === sort.key ? sort.currentSortDirection : 'NOS' }
							: cell
					)
				),
			},
		[headers, sort]
	);

	const sortedRows = React.useMemo<PlantRecord[]>(() => {
		if (!sort?.key || sort.currentSortDirection === 'NOS') {
			return rows;
		}
		const key = sort.key as keyof PlantRecord;
		const factor = sort.currentSortDirection === 'DESC' ? -1 : 1;
		return [...rows].sort((a, b) => factor * String(a[key]).localeCompare(String(b[key])));
	}, [rows, sort]);

	return (
		<KolTableStateless
			{...componentProps}
			_headers={sortedHeaders ?? componentProps._headers}
			_data={sortedRows}
			_selection={selection && { ...selection, selectedKeys: selectedKeys ?? selection.selectedKeys }}
			_on={{
				...componentProps._on,
				onSort: (_event: MouseEvent, payload: SortEventPayload) => {
					setSort({ key: payload.key, currentSortDirection: getNextSortDirection(payload.currentSortDirection) });
				},
				onSelectionChange: (_event: Event, keys: KoliBriTableSelectionKeys) => {
					setSelectedKeys(keys);
				},
				onChangeHeaderCells: (_event: Event, updatedHeaders: TableHeaders) => {
					setChangedHeaders(updatedHeaders);
				},
			}}
		/>
	);
};

const TableStatelessPreview: React.FC<PreviewDefaults<JSX.KolTableStateless>> = (props) => {
	const plantData = usePlantData();
	const rows = React.useMemo(() => plantData.slice(0, ROW_COUNT), [plantData]);

	const defaultProps = React.useMemo<JSX.KolTableStateless>(
		() => ({
			_label: translate({ id: 'preview.component.table-stateful.label' }),
			_headers: {
				horizontal: [
					[
						{ key: 'name', label: translate({ id: 'preview.component.table-stateful.column.name' }) },
						{ key: 'family', label: translate({ id: 'preview.component.table-stateful.column.family' }) },
						{ key: 'type', label: translate({ id: 'preview.component.table-stateful.column.type' }) },
						{ key: 'origin', label: translate({ id: 'preview.component.table-stateful.column.origin' }) },
					],
				],
			},
			_data: rows,
		}),
		[rows]
	);

	return (
		<Preview<JSX.KolTableStateless>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_selection: <TableSelectionProperty label="Selection" />,
				_dataFoot: <KolTextarea _label="dataFoot"></KolTextarea>,
				_hasSettingsMenu: <BooleanProperty label="HasSettingsMenu" />,
				_loading: <BooleanProperty label="Loading" />,
				_ariaLabelledby: <KolInputText _label="AriaLabelledby" />,
			}}
			componentName="KolTableStateless"
			layout={PreviewLayout.FULL_SIZE}
			hiddenPropsInCode={['_data']}
		>
			{(componentProps) => (
				<div className="w-full h-full overflow-auto">
					{componentProps._ariaLabelledby && (
						<KolHeading id={componentProps._ariaLabelledby} _label={componentProps._label ?? ''} _level={2} />
					)}
					<ControlledTableStateless componentProps={componentProps} rows={rows} />
				</div>
			)}
		</Preview>
	);
};

export default TableStatelessPreview;
