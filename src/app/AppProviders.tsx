import { useMemo, type ReactNode } from 'react';
import { createContainer } from './di/container';
import { DependenciesProvider } from '@/presentation/providers/DependenciesProvider';
import { LocaleProvider } from '@/presentation/providers/LocaleProvider';
import { ThemeProvider } from '@/presentation/providers/ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  const container = useMemo(createContainer, []);
  return (
    <DependenciesProvider value={container}>
      <ThemeProvider>
        <LocaleProvider>{children}</LocaleProvider>
      </ThemeProvider>
    </DependenciesProvider>
  );
}
