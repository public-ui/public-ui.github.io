import React, { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { KolButton } from '@public-ui/react';

type ClosableElementProps = {
	/** Beschriftung der Schaltfläche, die das geschlossene Element wieder einblendet. */
	reopenLabel: string;
	/** Rendert das Element. `close` gehört in dessen `_on.onClose`. */
	children: (close: () => void) => ReactNode;
};

/**
 * Für Komponenten, die sich beim Schließen nicht selbst ausblenden (z. B. Alert und Card): Entfernt das Element und
 * zeigt stattdessen eine Schaltfläche zum Wiederöffnen.
 */
const ClosableElement = ({ reopenLabel, children }: ClosableElementProps) => {
	const [closed, setClosed] = useState<boolean>(false);
	const elementRef = useRef<HTMLDivElement>(null);
	const reopenButtonRef = useRef<HTMLKolButtonElement>(null);
	const previousClosedRef = useRef<boolean>(closed);

	// Beim Schließen und Wiederöffnen verschwindet jeweils die gerade betätigte Schaltfläche. Der Fokus wandert
	// deshalb auf das, was an ihre Stelle tritt, statt verloren zu gehen – nicht aber beim Laden der Seite.
	useEffect(() => {
		if (previousClosedRef.current === closed) return;
		previousClosedRef.current = closed;
		if (closed) {
			void reopenButtonRef.current?.focus();
		} else {
			elementRef.current?.focus();
		}
	}, [closed]);

	return closed ? (
		<KolButton _label={reopenLabel} _on={{ onClick: () => setClosed(false) }} ref={reopenButtonRef} />
	) : (
		<div ref={elementRef} tabIndex={-1}>
			{children(() => setClosed(true))}
		</div>
	);
};

export default ClosableElement;
