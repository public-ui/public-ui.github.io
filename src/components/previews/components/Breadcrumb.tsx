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
				{
					_label: translate({ id: 'preview.component.breadcrumb.links.home', message: 'Startseite' }),
					_href: '#/',
					_icons: 'kolicon-kolibri',
					_hideLabel: true,
				},
				{
					_label: translate({ id: 'preview.component.breadcrumb.links.docs', message: 'Dokumentation' }),
					_href: '#/docs',
				},
				{
					_label: translate({ id: 'preview.component.breadcrumb.links.components', message: 'Komponenten' }),
					_href: '#/docs/components',
				},
				{ _label: 'Breadcrumb', _href: '#/docs/components/breadcrumb' },
				{
					_label: translate({ id: 'preview.component.breadcrumb.links.examples', message: 'Beispiele' }),
					_href: '#/docs/components/breadcrumb/examples',
				},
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
