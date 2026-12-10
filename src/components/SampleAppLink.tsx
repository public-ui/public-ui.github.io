import type { ComponentProps, FC } from 'react';
import React from 'react';
import { KolLink } from '@public-ui/react-v19';
import { useDocsVersion } from '@site/src/shares/version';

type SampleAppLinkProps = Omit<ComponentProps<typeof KolLink>, '_href'> & {
	/** Route in der Sample-App ohne `#/`, z. B. `icon/all-kolicons`. */
	route: string;
};

/**
 * `KolLink` auf eine Seite der Sample-App, die zur dokumentierten KoliBri-Major passt
 * (`sampleAppUrl` aus `version.config.js`). Öffnet standardmäßig in einem neuen Tab.
 */
export const SampleAppLink: FC<SampleAppLinkProps> = ({ route, _target = '_blank', ...props }) => {
	const { sampleAppUrl } = useDocsVersion();
	return <KolLink {...props} _href={`${sampleAppUrl}/#/${route}`} _target={_target} />;
};
