import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import { MultiLineTextProperty, SingleChoiceProperty, quoteVariantOptions } from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolQuote } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const QuotePreview: React.FC<PreviewDefaults<JSX.KolQuote>> = (props) => {
	const defaultProps = React.useMemo<JSX.KolQuote>(
		() => ({
			_label: translate({ id: 'preview.component.quote.label' }),
			_href: translate({ id: 'preview.component.quote.href' }),
			_quote: translate({ id: 'preview.component.quote.quote' }),
		}),
		[]
	);

	return (
		<Preview<JSX.KolQuote>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_href: <KolInputText _label="Source URL" />,
				_quote: <MultiLineTextProperty label="Quote" />,
				_variant: <SingleChoiceProperty label="Variant" defaultValue="inline" options={quoteVariantOptions} />,
			}}
			componentName="KolQuote"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => <KolQuote {...componentProps} />}
		</Preview>
	);
};

export default QuotePreview;
