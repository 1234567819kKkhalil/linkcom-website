import { AppProviders } from './AppProviders';
import { HomePage } from '@/presentation/pages/HomePage';

export function App() {
  return (
    <AppProviders>
      <HomePage />
    </AppProviders>
  );
}
