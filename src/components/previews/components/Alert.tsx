import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import {
	BooleanProperty,
	MultiLineTextProperty,
	SingleChoiceProperty,
	alertTypeOptions,
	alertVariantOptions,
} from '../properties';
import type { JSX } from '@public-ui/components';
import { KolAlert, KolInputText, KolSelect } from '@public-ui/react';
import { translate } from '@docusaurus/Translate';
import { sanitizeHtml } from '../../../shares/sanitize';
import type { PreviewDefaults } from '../utils';
import { ClosableElement, getPreviewDefaults } from '../utils';

interface AlertPreviewProps extends JSX.KolAlert {
	_slot?: string;
}
const AlertPreview = (props: PreviewDefaults<AlertPreviewProps>) => {
	const defaultProps = React.useMemo<AlertPreviewProps>(
		() => ({
			_label: translate({ id: 'preview.component.alert.label' }),
			_level: 3,
			_type: 'info',
			_variant: 'card',
			_alert: false,
			_hasCloser: false,
			_slot: translate({ id: 'preview.component.alert.content' }),
		}),
		[]
	);

	return (
		<Preview<AlertPreviewProps>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_type: <SingleChoiceProperty label="Type" defaultValue="info" options={alertTypeOptions} />,
				_variant: <SingleChoiceProperty label="Variant" defaultValue="card" options={alertVariantOptions} />,
				_level: (
					<KolSelect
						_label="Heading Level"
						_options={[
							{ label: 'No Heading (Bold Text)', value: '0' },
							{ label: 'H1', value: '1' },
							{ label: 'H2', value: '2' },
							{ label: 'H3', value: '3' },
							{ label: 'H4', value: '4' },
							{ label: 'H5', value: '5' },
							{ label: 'H6', value: '6' },
						]}
					/>
				),
				_alert: <BooleanProperty label="Screenreader Alert" />,
				_hasCloser: <BooleanProperty label="Closable" />,
				_slot: <MultiLineTextProperty label="Content" />,
			}}
			componentName="KolAlert"
			layout={PreviewLayout.DEFAULT}
			slotKey="_slot"
		>
			{(componentProps) => {
				const { _slot, ...alertProps } = componentProps;
				const sanitizedHtml = sanitizeHtml(_slot ?? '');
				return (
					<ClosableElement reopenLabel={translate({ id: 'preview.component.alert.reopen-button' })}>
						{(close) => (
							<KolAlert {...alertProps} _on={{ ...alertProps._on, onClose: close }}>
								<span dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
							</KolAlert>
						)}
					</ClosableElement>
				);
			}}
		</Preview>
	);
};

export default AlertPreview;
