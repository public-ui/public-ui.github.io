import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { KolImage } from '@public-ui/react-v19';

const Image = () => <KolImage _src={useBaseUrl('/assets/abgrenzung.jpg')} _alt="" _sizes="20vw" />;

export default Image;
