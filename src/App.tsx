import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PwaUpdatePrompt } from './components/PwaUpdatePrompt';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { AdventPage } from './pages/AdventPage';
import { CollectionPage } from './pages/CollectionPage';
import { HomePage } from './pages/HomePage';
import { InstallHelpPage } from './pages/InstallHelpPage';
import { SettingsPage } from './pages/SettingsPage';
import { WelcomePage } from './pages/WelcomePage';

function AppRoutes() {
  const { state } = useAppState();
  const hasName = state.name !== null;

  if (!hasName) {
    return (
      <Routes>
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/advent" element={<AdventPage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/install" element={<InstallHelpPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AppStateProvider>
        <BrowserRouter>
          <AppRoutes />
          <PwaUpdatePrompt />
        </BrowserRouter>
      </AppStateProvider>
    </ErrorBoundary>
  );
}
