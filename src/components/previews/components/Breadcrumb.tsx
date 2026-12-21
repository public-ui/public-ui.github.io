import React from 'react';
import Preview, { PreviewLayout } from '../Preview';
import type { JSX } from '@public-ui/components';
import { KolBreadcrumb, KolInputText } from '@public-ui/react-v19';
import LinksProperty from '../properties/LinksProperty';
import { translate } from '@docusaurus/Translate';
import type { PreviewDefaults } from '../utils';
import { getPreviewDefaults } from '../utils';

const BreadcrumbPreview = (props: PreviewDefaults<JSX.KolBreadcrumb>) => {
	const defaultProps = React.useMemo<JSX.KolBreadcrumb>(
		() => ({
			_label: translate({ id: 'preview.component.breadcrumb.label' }),
			_links: [
				{ _label: 'Startseite', _href: '#/', _icons: 'kolicon-kolibri', _hideLabel: true },
				{ _label: 'Dokumentation', _href: '#/docs' },
				{ _label: 'Komponenten', _href: '#/docs/components' },
				{ _label: 'Breadcrumb', _href: '#/docs/components/breadcrumb' },
				{ _label: 'Beispiele', _href: '#/docs/components/breadcrumb/beispiele' },
			],
		}),
		[]
	);

	return (
		<Preview<JSX.KolBreadcrumb>
			{...getPreviewDefaults(props, defaultProps)}
			propertyComponents={{
				_label: <KolInputText _label="Label" />,
				_links: <LinksProperty label="Links" />,
			}}
			componentName="KolBreadcrumb"
			layout={PreviewLayout.CENTERED}
		>
			{(props) => <KolBreadcrumb {...props} />}
		</Preview>
	);
};

export default BreadcrumbPreview;
