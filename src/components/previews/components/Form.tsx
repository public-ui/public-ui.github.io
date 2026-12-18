import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { ErrorListPropType, JSX } from '@public-ui/components';
import { KolButton, KolInputCheckbox, KolInputEmail, KolInputText, KolForm } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

/**
 * Fehlerliste für die Beispiele. Die Selektoren verweisen auf die Felder der Preview und werden beim Rendern auf
 * die jeweilige Preview-Instanz eingeschränkt, siehe `scopeErrorList`.
 */
const getErrorListDefault = (): ErrorListPropType[] => [
	{ message: translate({ id: 'preview.component.form.error.first-name' }), selector: '#first-name' },
	{ message: translate({ id: 'preview.component.form.error.email' }), selector: '#email' },
];

const ErrorListProperty = (props: {
	label: string;
	_value?: ErrorListPropType[];
	_on?: {
		onInput?: (event: Event, value: unknown) => void;
	};
}) => (
	<KolInputCheckbox
		_label={props.label}
		_variant="switch"
		_labelAlign="left"
		_checked={Array.isArray(props._value) && props._value.length > 0}
		_on={{
			onInput: (event: Event, value: unknown) => {
				props._on?.onInput?.(event, value ? getErrorListDefault() : []);
			},
		}}
	/>
);

const FormPreview: React.FC<PreviewDefaults<JSX.KolForm>> = (props) => {
	// Mehrere Previews stehen auf einer Seite. Eindeutige IDs je Instanz sorgen dafür, dass die Fehlerliste das Feld
	// der eigenen Preview fokussiert.
	const idPrefix = `form-preview-${React.useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
	const fieldId = (name: string) => `${idPrefix}-${name}`;
	const scopeErrorList = (errorList?: ErrorListPropType[]) =>
		errorList?.map((error) =>
			typeof error.selector === 'string' && error.selector.startsWith('#')
				? { ...error, selector: `#${fieldId(error.selector.slice(1))}` }
				: error
		);

	const defaultProps = React.useMemo<JSX.KolForm>(
		() => ({
			_requiredText: translate({ id: 'preview.component.form.label' }),
		}),
		[]
	);

	return (
		<Preview<JSX.KolForm>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_requiredText: <KolInputText _label="Required text" />,
				_errorList: <ErrorListProperty label="Error list" />,
			}}
			componentName="KolForm"
			layout={PreviewLayout.FULL_SIZE}
		>
			{(componentProps) => (
				<KolForm {...componentProps} _errorList={scopeErrorList(componentProps._errorList)} className="block w-full">
					<div className="grid w-full gap-2">
						<KolInputText
							id={fieldId('first-name')}
							_label={translate({ id: 'preview.component.form.first-name' })}
							_required
							_name="first-name"
						/>
						<KolInputText
							id={fieldId('last-name')}
							_label={translate({ id: 'preview.component.form.last-name' })}
							_required
							_name="last-name"
						/>
						<KolInputEmail
							id={fieldId('email')}
							_label={translate({ id: 'preview.component.form.email' })}
							_required
							_name="email"
						/>
						<div className="flex gap-2 pt-2">
							<KolButton _label={translate({ id: 'preview.component.form.submit' })} _type="submit" />
							<KolButton
								_label={translate({ id: 'preview.component.form.reset' })}
								_type="reset"
								_variant="secondary"
							/>
						</div>
					</div>
				</KolForm>
			)}
		</Preview>
	);
};

export default FormPreview;
