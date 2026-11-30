import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PwaUpdatePrompt } from './components/PwaUpdatePrompt';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { HomePage } from './pages/HomePage';
import { WelcomePage } from './pages/WelcomePage';

const AdventPage = lazy(() =>
  import('./pages/AdventPage').then((m) => ({ default: m.AdventPage })),
);
const CardMakerPage = lazy(() =>
  import('./pages/CardMakerPage').then((m) => ({ default: m.CardMakerPage })),
);
const CollectionPage = lazy(() =>
  import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage })),
);
const GiftsPage = lazy(() =>
  import('./pages/GiftsPage').then((m) => ({ default: m.GiftsPage })),
);
const InstallHelpPage = lazy(() =>
  import('./pages/InstallHelpPage').then((m) => ({
    default: m.InstallHelpPage,
  })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);

function RouteLoadingCard() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="diorama-card bg-snow p-6 text-center text-sm font-bold text-pine"
    >
      Warming up the room...
    </div>
  );
}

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
    <Suspense fallback={<RouteLoadingCard />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/advent" element={<AdventPage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/card" element={<CardMakerPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/install" element={<InstallHelpPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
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
