import { createContext, useContext, type ReactNode } from 'react';
import type { Dependencies } from '@/app/di/container';

const DependenciesContext = createContext<Dependencies | null>(null);

export function DependenciesProvider({ value, children }: { value: Dependencies; children: ReactNode }) {
  return <DependenciesContext.Provider value={value}>{children}</DependenciesContext.Provider>;
}

export function useDependencies(): Dependencies {
  const deps = useContext(DependenciesContext);
  if (!deps) throw new Error('useDependencies must be used inside <DependenciesProvider>');
  return deps;
}
