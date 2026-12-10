import { KolInputText } from '@public-ui/react-v19';
import React from 'react';

const ImageProperty = (props: {
	label: string;
	_value?: { uri: string; alt: string };
	_on?: {
		onInput?: (event: Event, value: unknown) => void;
	};
}) => {
	const [uri, setUri] = React.useState<string>(
		typeof props._value === 'object' && props._value?.uri ? props._value.uri : ''
	);

	const [alt, setAlt] = React.useState<string>(
		typeof props._value === 'object' && props._value?.alt ? props._value.alt : ''
	);

	const handleUriChange = (_event: Event, value: unknown) => {
		const newUri = value as string;
		setUri(newUri);
		const newValue = newUri ? { uri: newUri, alt: alt } : undefined;
		props._on?.onInput?.(_event, newValue);
	};

	const handleAltChange = (_event: Event, value: unknown) => {
		const newAlt = value as string;
		setAlt(newAlt);
		const newValue = newAlt ? { uri: uri, alt: newAlt } : undefined;
		props._on?.onInput?.(_event, newValue);
	};

	return (
		<fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
			<legend>{props.label}</legend>
			<div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
				<KolInputText _label="URI" _value={uri} _on={{ onInput: handleUriChange }} />
				<KolInputText _label="Alt" _value={alt} _on={{ onInput: handleAltChange }} />
			</div>
		</fieldset>
	);
};

export default ImageProperty;
