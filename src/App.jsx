/**
 * Root application component.
 *
 * Sets up client side routing and the features shared by every page: error
 * handling, a loading fallback for lazily loaded screens, the global
 * confirmation dialog, and toast notifications.
 */

import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import ErrorBoundary from '@/components/shared/ErrorBoundary';
import PageLoader from '@/components/shared/PageLoader';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '@/routes/AppRoutes';

/**
 * Renders the route tree inside an error boundary and a suspense fallback.
 * The confirmation dialog and toaster stay outside the boundary, so they keep
 * working even when a page fails to render.
 */
function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <AppRoutes />
        </Suspense>
      </ErrorBoundary>
      <ConfirmDialog />
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}

export default App;
