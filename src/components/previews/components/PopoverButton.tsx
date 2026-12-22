import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	IconsProperty,
	MultiLineTextProperty,
	SingleChoiceProperty,
	alignOptions,
	variantButtonOptions,
} from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolPopoverButton } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import { sanitizeHtml } from '../../../shares/sanitize';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

interface PopoverButtonPreviewProps extends JSX.KolPopoverButton {
	_slot?: string;
}

type PopoverButtonPreviewComponentProps = PreviewDefaults<PopoverButtonPreviewProps> & {
	/**
	 * Öffnet das Popover einmalig, sobald die Schaltfläche vollständig im sichtbaren Bereich ist, damit ein
	 * Feature-Beispiel den Popover-Inhalt ohne Klick zeigt. Erst beim Sichtbarwerden, weil das Popover sonst
	 * vor dem Abschluss des Seitenlayouts positioniert wird. Nur für ein Beispiel pro Seite verwenden: Es kann
	 * immer nur ein Popover gleichzeitig geöffnet sein.
	 */
	openWhenVisible?: boolean;
};

const PopoverButtonPreview: React.FC<PopoverButtonPreviewComponentProps> = ({ openWhenVisible, ...props }) => {
	const popoverButtonRef = React.useRef<HTMLKolPopoverButtonElement>(null);

	React.useEffect(() => {
		const element = popoverButtonRef.current;
		if (!openWhenVisible || !element || typeof IntersectionObserver === 'undefined') {
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					observer.disconnect();
					// Erst nach der Registrierung ist `showPopover` die Methode der Komponente und nicht die native HTMLElement-Methode.
					void customElements
						.whenDefined('kol-popover-button')
						.then(() => element.showPopover())
						.catch(() => undefined);
				}
			},
			{ threshold: 1 }
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [openWhenVisible]);

	const defaultProps = React.useMemo<PopoverButtonPreviewProps>(
		() => ({
			_label: translate({ id: 'preview.component.popover-button.label' }),
			_slot: translate({ id: 'preview.component.popover-button.slot' }),
		}),
		[]
	);

	return (
		<Preview<PopoverButtonPreviewProps>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_popoverAlign: <SingleChoiceProperty label="Popover Align" defaultValue="bottom" options={alignOptions} />,
				_tooltipAlign: <SingleChoiceProperty label="Tooltip Align" defaultValue="top" options={alignOptions} />,
				_variant: <SingleChoiceProperty label="Variant" defaultValue="normal" options={variantButtonOptions} />,
				_icons: <IconsProperty label="Icons" />,
				_slot: <MultiLineTextProperty label="Content" />,
				_disabled: <BooleanProperty label="Disabled" />,
				_hideLabel: <BooleanProperty label="Hide Label" />,
				_inline: <BooleanProperty label="Inline" />,
				_accessKey: <KolInputText _label="Access Key" />,
				_shortKey: <KolInputText _label="Short Key" />,
			}}
			componentName="KolPopoverButton"
			layout={PreviewLayout.CENTERED}
			slotKey="_slot"
		>
			{(componentProps) => {
				const { _slot, ...popoverButtonProps } = componentProps;
				const sanitizedHtml = sanitizeHtml(_slot ?? '');
				return (
					<div className="min-h-44">
						<KolPopoverButton {...popoverButtonProps} ref={popoverButtonRef}>
							<div
								style={{
									border: '1px solid #d1d5db',
									borderRadius: '8px',
									background: '#fff',
									padding: '16px',
									boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
								}}
								dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
							/>
						</KolPopoverButton>
					</div>
				);
			}}
		</Preview>
	);
};

export default PopoverButtonPreview;
