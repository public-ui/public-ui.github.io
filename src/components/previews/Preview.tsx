import type { ReactNode, ReactElement } from 'react';
import React, { useLayoutEffect, useRef, useState, cloneElement } from 'react';
import { KolButton, KolDetails } from '@public-ui/react';
import { translate } from '@docusaurus/Translate';
import hljs from 'highlight.js/lib/core';
import xml from 'highlight.js/lib/languages/xml';
import 'highlight.js/styles/github.css';
import { htmlToJsx, stringifyValue } from './utils/sourceCode';

hljs.registerLanguage('xml', xml);

type PropertyComponent = ReactElement<{
	_on?: {
		onInput?: (event: Event, value: unknown) => void;
	};
	[key: string]: unknown;
}>;

export enum PreviewLayout {
	DEFAULT,
	CENTERED,
	FULL_SIZE,
}

/**
 * Der Dokumentationsabschnitt, in dem eine Preview steht.
 *
 * - `example`     – Abschnitt "Beispiel": reine Darstellung der Komponente.
 * - `playground`  – Abschnitt "Playground": freies Ausprobieren aller sinnvollen Eigenschaften.
 * - `feature`     – Abschnitt "Funktionalitaeten (mit Code)": gezielte Demonstration einzelner Eigenschaften.
 */
export type PreviewContext = 'example' | 'playground' | 'feature';

type PreviewContextConfig = {
	/** Welche Eigenschaften angeboten werden. */
	properties: 'none' | 'sensible' | 'selected';
	/** Zustand des Quellcode-Bereichs beim Laden der Seite. */
	code: 'collapsed' | 'expanded';
};

/**
 * Zentrale Darstellungsregel. Sie ersetzt die fruehere Konfiguration je Aufrufstelle und
 * haelt die Komponentendokumentationen untereinander konsistent.
 */
export const PREVIEW_CONTEXT_CONFIG: Record<PreviewContext, PreviewContextConfig> = {
	example: { properties: 'none', code: 'collapsed' },
	playground: { properties: 'sensible', code: 'collapsed' },
	feature: { properties: 'selected', code: 'expanded' },
};

/**
 * Eigenschaften, die beim freien Ausprobieren nicht weiterhelfen: ARIA-Attribute sowie
 * technische Attribute ohne unmittelbaren Effekt auf die Darstellung. Im Kontext `feature`
 * koennen sie weiterhin gezielt ueber `visibleProperties` gezeigt werden.
 *
 * Nicht enthalten sind `_accessKey` und `_shortKey`: Beide wirken sich sichtbar aus
 * (`_shortKey` ergaenzt einen Hinweis hinter der Beschriftung) und gehoeren damit in den
 * Playground.
 */
const TECHNICAL_PROPERTY_NAMES = new Set(['_name', '_customCss']);

const isSensibleProperty = (key: string): boolean => !key.startsWith('_aria') && !TECHNICAL_PROPERTY_NAMES.has(key);

/**
 * Breite der Preview in Pixeln, unter der die Eigenschaftenliste nicht mehr neben die Komponente passt. Die
 * Liste belegt bis zu 400px, der Rest bleibt der Komponente. Maßgeblich ist die Breite der Preview und nicht die
 * des Fensters, weil Seitennavigation und Inhaltsverzeichnis den verfügbaren Platz mitbestimmen. Komponenten in
 * voller Größe (z. B. Tabellen) brauchen mehr Platz.
 */
const getMinWidthForSideBySide = (layout: PreviewLayout): number => (layout === PreviewLayout.FULL_SIZE ? 920 : 640);

type PreviewProps<TProps> = {
	children: (props: TProps) => ReactNode;
	context: PreviewContext;
	initialProps: TProps;
	propertyComponents?: Partial<Record<keyof TProps, PropertyComponent>>;
	componentName?: string;
	visibleProperties?: (keyof TProps)[];
	layout?: PreviewLayout;
	slotKey?: keyof TProps;
	sourceFormatter?: (props: TProps) => string | undefined;
	hiddenPropsInCode?: string[] | undefined;
	maxHeight?: string | undefined;
};

const Preview = <TProps,>({
	children,
	context,
	initialProps,
	propertyComponents,
	componentName,
	visibleProperties,
	layout = PreviewLayout.DEFAULT,
	slotKey,
	sourceFormatter,
	hiddenPropsInCode,
	maxHeight,
}: PreviewProps<TProps>) => {
	const contextConfig = PREVIEW_CONTEXT_CONFIG[context];
	if (!contextConfig) {
		// Bewusst ein Fehler statt eines stillen Fallbacks: Docusaurus rendert die Seiten beim
		// Build vor, ein ungültiger Kontext fällt dadurch im Build auf statt erst später in der
		// Oberfläche.
		throw new Error(
			`Preview: Unbekannter context "${String(context)}". Erlaubt sind ${Object.keys(PREVIEW_CONTEXT_CONFIG)
				.map((key) => `"${key}"`)
				.join(', ')}.`
		);
	}
	const [currentProps, setCurrentProps] = useState<TProps>(initialProps);
	const [codeOpen, setCodeOpen] = useState<boolean>(contextConfig.code === 'expanded');
	const [copySuccess, setCopySuccess] = useState<boolean>(false);
	const previewRef = useRef<HTMLDivElement>(null);
	// `undefined`, solange die Breite noch nicht gemessen ist.
	const [isNarrow, setIsNarrow] = useState<boolean | undefined>(undefined);
	// Startet eingeklappt: Ein `_open`, das gesetzt wird, bevor `kol-details` geladen ist, bleibt als Attribut
	// stehen und würde ein anschließendes Einklappen überstimmen.
	const [propertiesOpen, setPropertiesOpen] = useState<boolean>(false);

	useLayoutEffect(() => {
		const element = previewRef.current;
		if (!element) return;

		const measure = () => {
			// In ausgeblendeten Bereichen (z. B. inaktiven Tabs) ist die Breite 0 und sagt nichts über den Platz aus.
			if (element.offsetWidth > 0) {
				setIsNarrow(element.offsetWidth < getMinWidthForSideBySide(layout));
			}
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		return () => observer.disconnect();
	}, [layout]);

	useLayoutEffect(() => {
		if (isNarrow !== undefined) {
			setPropertiesOpen(!isNarrow);
		}
	}, [isNarrow]);

	const updateProperty = (key: keyof TProps, value: unknown) => {
		setCurrentProps((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	// Add event handlers to automatically update state for interactive components
	const enhancePropsWithEventHandlers = (props: TProps): TProps => {
		const enhanced = { ...props };
		const existingOn = (enhanced as Record<string, unknown>)._on as Record<string, unknown> | undefined;

		// Mapping of events to the properties they should update
		const eventPropertyMap: Record<string, string> = {
			onInput: '_value', // For input components (text, number, range, etc.)
			onToggle: '_open', // For accordion, details, drawer
			onChange: '_checked', // For checkbox, radio (fallback)
			onChangePage: '_page', // For pagination: it reports the target page instead of setting `_page` itself
		};

		// Create enhanced _on object with auto-updating handlers
		const enhancedOn: Record<string, unknown> = { ...existingOn };

		Object.entries(eventPropertyMap).forEach(([eventName, propertyName]) => {
			// Check if the component has this property
			if (propertyName in (props as object)) {
				// Only add handler if not already defined by user
				if (!existingOn?.[eventName]) {
					enhancedOn[eventName] = (_event: Event, value: unknown) => {
						// Update the corresponding property
						updateProperty(propertyName as keyof TProps, value);
					};
				} else {
					// If user provided a handler, wrap it to also update state
					const userHandler = existingOn[eventName] as (event: Event, value: unknown) => void;
					enhancedOn[eventName] = (event: Event, value: unknown) => {
						updateProperty(propertyName as keyof TProps, value);
						userHandler(event, value);
					};
				}
			}
		});

		// Special case for checkbox: onInput updates _checked
		if ('_checked' in (props as object) && !existingOn?.onInput) {
			enhancedOn.onInput = (_event: Event, value: unknown) => {
				updateProperty('_checked' as keyof TProps, value);
			};
		}

		(enhanced as Record<string, unknown>)._on = enhancedOn;
		return enhanced;
	};

	const generateSourceCode = () => {
		if (!componentName) return '';

		if (sourceFormatter) {
			const customSource = sourceFormatter(currentProps);
			if (customSource) return customSource;
		}

		const slotValue = slotKey ? (currentProps as Record<string, unknown>)[slotKey as string] : undefined;

		const formatValue = (value: unknown): string => {
			if (typeof value === 'string') {
				return `"${value}"`;
			}
			if (typeof value === 'boolean') {
				return value ? '{true}' : '{false}';
			}
			if (typeof value === 'number') {
				return `{${value}}`;
			}
			if (value === null || value === undefined || (Array.isArray(value) && value.length === 0)) {
				return '';
			}
			return `{${stringifyValue(value)}}`;
		};

		const propsString = Object.entries(currentProps as Record<string, unknown>)
			.filter(([key]) => (slotKey ? key !== slotKey : true))
			.filter(([, value]) => value !== undefined && value !== null && value !== '')
			.map(([key, value]) => {
				if (hiddenPropsInCode?.some((prop) => prop === key)) {
					return `\n  ${key}={...}`;
				}
				const formattedValue = formatValue(value);
				return formattedValue ? `\n  ${key}=${formattedValue}` : '';
			})
			.filter(Boolean)
			.sort()
			.join('');

		if (slotKey !== undefined) {
			let slotContent = '';
			if (typeof slotValue === 'string') {
				slotContent = htmlToJsx(slotValue);
			} else if (typeof slotValue === 'number' || typeof slotValue === 'boolean') {
				slotContent = String(slotValue);
			} else if (slotValue !== undefined && slotValue !== null) {
				slotContent = JSON.stringify(slotValue);
			}

			const openTag = propsString ? `<${componentName}${propsString}\n>` : `<${componentName}>`;
			return `${openTag}${slotContent}</${componentName}>`;
		}

		return `<${componentName}${propsString}\n/>`;
	};

	const renderSourceCode = () => {
		if (!componentName) return null;

		const sourceCode = generateSourceCode();

		const copyToClipboard = async () => {
			try {
				await navigator.clipboard.writeText(sourceCode);
				setCopySuccess(true);
				setTimeout(() => setCopySuccess(false), 2000);
			} catch (err) {
				console.error('Failed to copy code: ', err);
			}
		};

		// highlight.js escapes HTML entities in its output, making it safe to use with dangerouslySetInnerHTML
		const highlightedCode = hljs.highlight(sourceCode, { language: 'xml' }).value;

		return (
			<div className="relative p-2 my-2 bg-gray-100 border-solid border-gray-300 rounded-md">
				<pre className="overflow-auto m-0 p-1">
					<code className="hljs" dangerouslySetInnerHTML={{ __html: highlightedCode }} />
				</pre>
				<KolButton
					style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', backgroundColor: 'transparent' }}
					_label={translate({ id: 'preview.sourceCode.copyButton' })}
					_hideLabel
					_variant="secondary"
					_icons={copySuccess ? 'fa-solid fa-check' : 'fa-solid fa-copy'}
					_on={{
						onClick: () => void copyToClipboard(),
					}}
				/>
			</div>
		);
	};

	/**
	 * Leitet aus dem Kontext ab, welche Eigenschaften angeboten werden.
	 * `visibleProperties` wird nur im Kontext `feature` ausgewertet.
	 */
	const getPropertyEntries = () => {
		if (!propertyComponents || contextConfig.properties === 'none') return [];

		const entries = Object.entries(propertyComponents).map(
			([key, cmp]) => [key as keyof TProps, cmp as PropertyComponent] as const
		);

		if (contextConfig.properties === 'selected' && visibleProperties) {
			return entries.filter(([key]) => visibleProperties.includes(key));
		}

		// Fallback im Kontext `feature`: Ohne Auswahl werden alle sinnvollen Eigenschaften
		// angeboten. In der deutschen Leitfassung erzwingt `scripts/check.preview.context.js`
		// eine explizite Auswahl, damit dieser Fall dort nicht eintritt.

		return entries.filter(([key]) => isSensibleProperty(key as string));
	};

	const renderPropertyComponents = (filteredEntries: ReturnType<typeof getPropertyEntries>) => {
		return (
			<div
				className={`grid content-start ${isNarrow ? '' : 'px-4 py-2 border-2 border-solid border-gray-200 rounded-md'}`}
			>
				<KolDetails
					_label={translate({ id: 'preview.props.heading' })}
					_open={propertiesOpen}
					_on={{ onToggle: (_, open) => setPropertiesOpen(open) }}
				>
					<div className="flex flex-col flex-wrap gap-x-4 gap-y-2 p-2">
						{filteredEntries.map(([key, component]) => {
							if (!React.isValidElement(component)) return null;

							// Get the current value for this property
							const currentValue = currentProps[key];

							// `_on` ist bei jedem Render ein neues Objekt. Property-Editoren dürfen es deshalb nicht in die
							// Abhängigkeiten eines Effects aufnehmen, der `onInput` aufruft, sonst entsteht eine Endlosschleife.
							return cloneElement(component, {
								...component.props,
								key: key as string,
								_value: currentValue,
								_on: {
									...component.props?._on,
									onInput: (event: Event, value: unknown) => {
										updateProperty(key, value);
										// Call original onInput if it exists
										component.props?._on?.onInput?.(event, value);
									},
								},
							});
						})}
					</div>
				</KolDetails>
			</div>
		);
	};

	const propertyEntries = getPropertyEntries();
	const hasProp = propertyEntries.length > 0;
	return (
		<div
			ref={previewRef}
			className={`preview ${
				hasProp && !isNarrow ? 'props' : ''
			} gap-4 border-2 border-solid border-gray-200 rounded-md p-2`}
		>
			<div
				className={`flex ${layout === PreviewLayout.CENTERED ? '' : 'items-center'} ${
					layout === PreviewLayout.FULL_SIZE ? 'h-98' : ''
				}`}
			>
				<div
					className={`${
						layout === PreviewLayout.FULL_SIZE
							? 'w-full h-full'
							: `px-4 py-0 ${layout === PreviewLayout.CENTERED ? 'm-auto' : 'grow'}`
					}`}
					style={{ maxHeight: maxHeight, overflow: 'auto' }}
				>
					{children(enhancePropsWithEventHandlers(currentProps))}
				</div>
			</div>
			{hasProp && renderPropertyComponents(propertyEntries)}
			<KolDetails
				className="col-span-full"
				_label={translate({ id: 'preview.sourceCode.heading' })}
				_open={codeOpen}
				_on={{ onToggle: (_, open) => setCodeOpen(open) }}
			>
				{renderSourceCode()}
			</KolDetails>
		</div>
	);
};

export default Preview;
