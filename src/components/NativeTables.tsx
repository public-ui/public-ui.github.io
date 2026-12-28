import type { PropsWithChildren, ReactNode } from 'react';
import React, { createContext } from 'react';

export const NativeTablesContext = createContext(false);

/** Markdown-Tabellen innerhalb dieser Komponente bleiben native Tabellen, statt als `KolTableStateless` gerendert zu werden. */
export default function NativeTables({ children }: PropsWithChildren): ReactNode {
	return <NativeTablesContext.Provider value={true}>{children}</NativeTablesContext.Provider>;
}
