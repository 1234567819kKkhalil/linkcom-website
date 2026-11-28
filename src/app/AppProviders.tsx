import { useMemo, type ReactNode } from 'react';
import { createContainer } from './di/container';
import { DependenciesProvider } from '@/presentation/providers/DependenciesProvider';
import { LocaleProvider } from '@/presentation/providers/LocaleProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  const container = useMemo(createContainer, []);
  return (
    <DependenciesProvider value={container}>
      <LocaleProvider>{children}</LocaleProvider>
    </DependenciesProvider>
  );
}
