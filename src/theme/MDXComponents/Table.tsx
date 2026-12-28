import type { ComponentProps, CSSProperties, ReactElement, ReactNode } from 'react';
import React, { Children, isValidElement, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { KoliBriTableCell, KoliBriTableDataType } from '@public-ui/components';
import { KolTableStateless } from '@public-ui/react';
import { translate } from '@docusaurus/Translate';
import { NativeTablesContext } from '../../components/NativeTables';
import { getText } from '../../utils/getText';
import styles from './Table.module.css';

type TableElement = ReactElement<{ children?: ReactNode; style?: CSSProperties }>;
type TableContent = { head: TableElement[]; labels: string[]; rows: TableElement[][] };
type Layout = { label: string; widths: number[] };

/** Bis zu dieser Breite bleibt der Inhalt einer Spalte einzeilig. */
const MAX_COLUMN_WIDTH = 320;
/** Auf schmalen Bildschirmen passt eine Spalte immer ganz in den sichtbaren Bereich. */
const MAX_COLUMN_SHARE = 0.8;
/** Platz für das Icon, das KoliBri-Links hinter dem Text anzeigen. */
const ICON_SPACE = '\u2003\u2003';

/**
 * Das CSS der Seite wirkt nicht im Shadow DOM der Tabelle. Inline-Code bekommt hier dasselbe Aussehen wie im Fließtext.
 * Die Beschriftung wiederholt die Überschrift über der Tabelle und ist deshalb nur für Screenreader da. Sie erhält bei
 * scrollbaren Tabellen den Fokus und muss im Scrollbereich verankert sein, damit die Pfeiltasten ihn scrollen.
 * Die Meldung „Daten … wurden geladen“ entfällt, sonst würde sie beim Öffnen einer Seite für jede Tabelle angesagt.
 */
const SHADOW_CSS = `
code {
	background-color: var(--ifm-code-background);
	border: 0.1rem solid rgba(0, 0, 0, 0.1);
	border-radius: var(--ifm-code-border-radius);
	font-family: inherit;
	font-size: var(--ifm-code-font-size);
	hyphens: manual;
	padding: var(--ifm-code-padding-vertical) var(--ifm-code-padding-horizontal);
	vertical-align: middle;
}
.kol-table__scroll-container > [role='alert'] {
	display: none;
}
.kol-table__scroll-container {
	position: relative;
}
.kol-table__caption {
	clip-path: inset(50%);
	height: 1px;
	min-height: 0;
	overflow: hidden;
	padding: 0;
	position: absolute;
	white-space: nowrap;
	width: 1px;
}`;

let shadowStyleSheet: CSSStyleSheet | undefined;

const adoptShadowStyles = (root: Node): void => {
	if (!(root instanceof ShadowRoot)) return;
	if (!shadowStyleSheet) {
		shadowStyleSheet = new CSSStyleSheet();
		shadowStyleSheet.replaceSync(SHADOW_CSS);
	}
	if (!root.adoptedStyleSheets.includes(shadowStyleSheet)) {
		root.adoptedStyleSheets = [...root.adoptedStyleSheets, shadowStyleSheet];
	}
};

const getElements = (node: ReactNode): TableElement[] =>
	Children.toArray(node).filter((child): child is TableElement => isValidElement(child));

const hasSuperscript = (node: ReactNode): boolean =>
	getElements(node).some((element) => element.type === 'sup' || hasSuperscript(element.props.children));

/** `null`, wenn `KolTableStateless` die Tabelle nicht verlustfrei darstellen kann: Spaltenüberschriften sind dort reiner Text. */
const getContent = (children: ReactNode): TableContent | null => {
	const [thead, tbody] = getElements(children);
	const head = getElements(getElements(thead?.props.children)[0]?.props.children);
	const rows = getElements(tbody?.props.children).map((row) => getElements(row.props.children));
	const labels = head.map((cell) => getText(cell.props.children));
	if (rows.length === 0 || labels.includes(null) || head.some((cell) => hasSuperscript(cell.props.children)))
		return null;
	return { head, labels: labels as string[], rows };
};

/** Beschriftung ist die nächste Überschrift vor der Tabelle, ohne den Text des Ankerlinks. */
const findLabel = (table: HTMLTableElement): string => {
	const headings = table.closest('.markdown')?.querySelectorAll('h1, h2, h3, h4, h5, h6') ?? [];
	const preceding = Array.from(headings).filter(
		(heading) => heading.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING
	);
	const heading = (preceding.pop() ?? document.querySelector('h1'))?.cloneNode(true) as Element | undefined;
	heading?.querySelector('.hash-link')?.remove();
	return heading?.textContent?.trim() || translate({ id: 'mdx-table.label', message: 'Tabelle' });
};

/**
 * Kopie der Tabelle, in der KoliBri-Komponenten durch ihr `_label` ersetzt sind. Ihr Text steht im Shadow DOM und ist beim
 * Laden der Seite meist noch nicht gerendert, Spalten mit Links würden sonst zu schmal gemessen.
 */
const cloneWithLabels = (table: HTMLTableElement): HTMLTableElement => {
	const clone = table.cloneNode(true) as HTMLTableElement;
	const copies = Array.from(clone.querySelectorAll('*'));
	Array.from(table.querySelectorAll<Element & { _label?: unknown }>('*')).forEach((element, index) => {
		if (typeof element._label === 'string') copies[index].replaceWith(element._label + ICON_SPACE);
	});
	return clone;
};

/**
 * `KolTableStateless` macht ohne `width` alle Spalten gleich breit. Hier bekommt jede Spalte so viel Platz, dass ihr Inhalt
 * einzeilig bleibt, höchstens aber `MAX_COLUMN_WIDTH`. Reicht der Platz dafür nicht, wird die Tabelle seitlich scrollbar.
 * Bleibt Platz übrig, geht er an die Spalten, deren Inhalt noch umbricht.
 */
const measureWidths = (original: HTMLTableElement): number[] => {
	const available = original.parentElement?.clientWidth ?? 0;
	if (available === 0) return [];

	const table = cloneWithLabels(original);
	Object.assign(table.style, { display: 'table', whiteSpace: 'nowrap', width: 'max-content' });
	original.after(table);
	const singleLine = Array.from(table.rows[0].cells).map((cell) => Math.ceil(cell.getBoundingClientRect().width));
	table.remove();

	const limit = Math.min(MAX_COLUMN_WIDTH, available * MAX_COLUMN_SHARE);
	const widths = singleLine.map((width) => Math.min(width, limit));
	const missing = singleLine.map((width, index) => width - widths[index]);
	const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
	const share = sum(missing) > 0 ? Math.min(1, Math.max(0, available - sum(widths)) / sum(missing)) : 0;
	return widths.map((width, index) => Math.floor(width + missing[index] * share));
};

function KolMDXTable({ content, native }: { content: TableContent; native: ReactNode }): ReactNode {
	const { head, labels, rows } = content;
	const wrapperRef = useRef<HTMLDivElement>(null);
	const [layout, setLayout] = useState<Layout>();
	const [cells, setCells] = useState<ReadonlyMap<string, HTMLElement>>();

	useEffect(() => {
		const table = wrapperRef.current?.querySelector('table');
		if (table) setLayout({ label: findLabel(table), widths: measureWidths(table) });
	}, []);

	const headers = useMemo(() => {
		const rendered = new Map<string, HTMLElement>();
		return {
			horizontal: [
				head.map((cell, column) => ({
					key: `${column}`,
					label: labels[column],
					textAlign: cell.props.style?.textAlign as KoliBriTableCell['textAlign'],
					width: layout?.widths[column],
					// Merkt sich nur das Zellelement, den Inhalt rendert React unten per Portal hinein.
					render: (element: HTMLElement, _cell: KoliBriTableCell, row: unknown) => {
						rendered.set(`${(row as { id: number }).id}-${column}`, element);
						if (rendered.size === rows.length * head.length) {
							adoptShadowStyles(element.getRootNode());
							setCells(new Map(rendered));
						}
					},
				})),
			],
		};
	}, [head, labels, layout, rows]);
	const data = useMemo<KoliBriTableDataType[]>(() => rows.map((_, id) => ({ id })), [rows]);

	return (
		<div ref={wrapperRef}>
			{!cells && native}
			{layout && (
				<KolTableStateless
					className={styles.table}
					style={{ display: cells ? 'block' : 'none' }}
					_label={layout.label}
					_headers={headers}
					_data={data}
				/>
			)}
			{cells &&
				rows.flatMap((row, rowIndex) =>
					row.map((cell, column) => {
						const key = `${rowIndex}-${column}`;
						const element = cells.get(key);
						return element && createPortal(cell.props.children, element, key);
					})
				)}
		</div>
	);
}

/**
 * Rendert Markdown-Tabellen als `KolTableStateless`, um wie bei den Links (`A.tsx`) zu zeigen, dass die Komponente in einer
 * Anwendung funktioniert.
 *
 * Das gebaute HTML enthält die native Tabelle, damit Suche und Suchmaschinen den Inhalt finden. Im Browser wird sie ersetzt,
 * sobald alle Zellen der KoliBri-Tabelle bereitstehen.
 *
 * Nativ bleiben Tabellen in `NativeTables` (generierte Readmes) und solche, deren Spaltenüberschriften nicht nur aus Text
 * bestehen oder hochgestellte Verweise enthalten.
 */
export default function MDXTable(props: ComponentProps<'table'>): ReactNode {
	const isNative = useContext(NativeTablesContext);
	const content = useMemo(() => (isNative ? null : getContent(props.children)), [isNative, props.children]);
	const native = <table {...props} />;

	return content ? <KolMDXTable content={content} native={native} /> : native;
}
