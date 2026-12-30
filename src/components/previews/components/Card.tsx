import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import { BooleanProperty, ImageProperty, LevelProperty, MultiLineTextProperty } from '../properties';
import type { JSX } from '@public-ui/components';
import { KolInputText, KolCard, KolSelect } from '@public-ui/react';
import { translate } from '@docusaurus/Translate';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import { sanitizeHtml } from '../../../shares/sanitize';
import type { PreviewDefaults } from '../utils';
import { ClosableElement, getPreviewDefaults } from '../utils';

interface CardPreviewProps extends JSX.KolCard {
	_slot?: string;
}

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const CardPreview = (props: PreviewDefaults<CardPreviewProps>) => {
	const { withBaseUrl } = useBaseUrlUtils();
	// Die Rose aus den Tabs- und Tabellen-Previews (`Tabs.tsx`, `TableStateful.tsx`), damit die Beispiele
	// der Doku zusammenpassen. Bild und Text stehen im Slot und erscheinen so auch im angezeigten Code.
	const defaultProps = React.useMemo<CardPreviewProps>(() => {
		const imageSrc = withBaseUrl('/assets/samples/plants/rose.webp');
		const imageAlt = translate({ id: 'preview.component.tabs.plants.rose.image-alt' });
		const description = translate({ id: 'preview.component.tabs.plants.rose.description' });
		return {
			_label: translate({ id: 'preview.component.table-stateful.plant.rose' }),
			_slot: `<img src="${escapeAttribute(imageSrc)}" alt="${escapeAttribute(
				imageAlt
			)}" width="240" />\n<p>${description}</p>`,
		};
	}, [withBaseUrl]);

	return (
		<Preview<CardPreviewProps>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_slot: <MultiLineTextProperty label="Content" />,
				_level: <LevelProperty label="Level" defaultValue={0} />,
				_hasCloser: <BooleanProperty label="Closable" />,
				_image: <ImageProperty label="Image" />,
				_href: <KolInputText _label="Href" />,
				_target: (
					<KolSelect
						_label="Target"
						_options={[
							{ label: '_self', value: '_self' },
							{ label: '_blank', value: '_blank' },
						]}
					/>
				),
			}}
			componentName="KolCard"
			layout={PreviewLayout.CENTERED}
			slotKey="_slot"
		>
			{(componentProps) => {
				const { _slot, ...cardProps } = componentProps;
				const sanitizedHtml = sanitizeHtml(_slot ?? '');
				return (
					<ClosableElement reopenLabel={translate({ id: 'preview.component.card.reopen-button' })}>
						{(close) => (
							<KolCard className="block w-[28rem] max-w-full" {...cardProps} _on={{ ...cardProps._on, onClose: close }}>
								<div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
							</KolCard>
						)}
					</ClosableElement>
				);
			}}
		</Preview>
	);
};

export default CardPreview;
