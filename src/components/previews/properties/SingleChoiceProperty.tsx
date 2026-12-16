import type { RadioOption } from '@public-ui/components';
import { KolInputRadio } from '@public-ui/react-v19';
import React from 'react';

/**
 * Eine Option ist entweder der Wert selbst (das Label wird daraus mit großem Anfangsbuchstaben abgeleitet)
 * oder ein Paar aus Label und Wert.
 */
export type SingleChoiceOption = string | { label: string; value: string };

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const toRadioOption = (option: SingleChoiceOption): RadioOption<string> =>
	typeof option === 'string' ? { label: capitalize(option), value: option } : option;

export const alignOptions: SingleChoiceOption[] = ['top', 'right', 'bottom', 'left'];
export const orientationOptions: SingleChoiceOption[] = ['vertical', 'horizontal'];
export const alertTypeOptions: SingleChoiceOption[] = ['default', 'success', 'info', 'warning', 'error'];
export const alertVariantOptions: SingleChoiceOption[] = [{ label: 'Message', value: 'msg' }, 'card'];
export const quoteVariantOptions: SingleChoiceOption[] = ['block', 'inline'];
export const tabBehaviorOptions: SingleChoiceOption[] = [
	{ label: 'select-automatic', value: 'select-automatic' },
	{ label: 'select-manual', value: 'select-manual' },
];
export const variantButtonOptions: SingleChoiceOption[] = [
	'normal',
	'primary',
	'secondary',
	'tertiary',
	'danger',
	'ghost',
];
export const variantLinkOptions: SingleChoiceOption[] = ['normal', 'small'];
export const variantDialogOptions: SingleChoiceOption[] = ['card', 'blank'];
export const variantTabsOptions = ['sticky', 'none'];

/**
 * Eigenschaft mit genau einem Wert aus einer festen Liste (z. B. `_align`, `_variant`).
 * Als Radio-Gruppe umgesetzt, damit immer eine Option gewählt ist und sich die gewählte nicht abwählen lässt.
 */
const SingleChoiceProperty = (props: {
	label: string;
	options: SingleChoiceOption[];
	defaultValue: string;
	_value?: string;
	_on?: {
		onInput?: (event: Event, value: unknown) => void;
	};
}) => {
	const radioOptions = React.useMemo(() => props.options.map(toRadioOption), [props.options]);

	return (
		<KolInputRadio
			_label={props.label}
			_orientation="horizontal"
			_options={radioOptions}
			_value={props._value ?? props.defaultValue}
			_on={{
				onInput: (event: Event, value: unknown) => {
					props._on?.onInput?.(event, value);
				},
			}}
		/>
	);
};

export default SingleChoiceProperty;
