import type { ReactNode } from 'react';
import { Children, isValidElement } from 'react';

/** Liest den Text aus, auch wenn er formatiert ist (`**fett**`, `` `Code` ``). `null`, wenn er nicht nur aus Text besteht. */
export const getText = (node: ReactNode): string | null => {
	if (typeof node === 'string' || typeof node === 'number') return String(node);
	if (node === null || node === undefined || typeof node === 'boolean') return '';
	if (Array.isArray(node)) {
		const parts = node.map(getText);
		return parts.includes(null) ? null : parts.join('');
	}
	if (isValidElement<{ children?: ReactNode }>(node)) {
		if (node.type === 'img') return null;
		return node.props.children === undefined ? null : getText(Children.toArray(node.props.children));
	}
	return null;
};
