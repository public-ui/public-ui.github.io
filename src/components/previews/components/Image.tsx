import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolImage, KolInputText, KolSelect } from '@public-ui/react-v19';
import { translate } from '@docusaurus/Translate';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const ImagePreview = (props: PreviewDefaults<JSX.KolImage>) => {
	const { withBaseUrl } = useBaseUrlUtils();
	// Pfade wie `/assets/…` liegen unter der baseUrl der Version; der angezeigte Quellcode zeigt sie unverändert.
	// Nur root-absolute Pfade; eingegebene URLs (`https://…`, `//…`, relativ) bleiben, wie sie sind.
	const resolveUrl = (url: string) => (/^\/(?!\/)/.test(url) ? withBaseUrl(url) : url);
	const resolveSrcset = (srcset?: string) =>
		srcset
			?.split(',')
			.map((candidate) => candidate.trim().replace(/^\S+/, resolveUrl))
			.join(', ');

	const defaultProps = React.useMemo<JSX.KolImage>(
		() => ({
			_src: '/assets/sample-image.png',
			_alt: translate({ id: 'preview.component.image.label' }),
			_loading: 'lazy',
		}),
		[]
	);

	return (
		<Preview<JSX.KolImage>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_src: <KolInputText _label="Source (URL)" />,
				_alt: <KolInputText _label="Alternative Text" />,
				_loading: (
					<KolSelect
						_label="Loading"
						_options={[
							{ label: 'Lazy', value: 'lazy' },
							{ label: 'Eager', value: 'eager' },
						]}
					/>
				),
				_sizes: <KolInputText _label="Sizes" />,
				_srcset: <KolInputText _label="Srcset" />,
			}}
			componentName="KolImage"
			layout={PreviewLayout.CENTERED}
		>
			{(componentProps) => (
				<KolImage
					{...componentProps}
					_src={resolveUrl(componentProps._src)}
					_srcset={resolveSrcset(componentProps._srcset)}
				/>
			)}
		</Preview>
	);
};

export default ImagePreview;
