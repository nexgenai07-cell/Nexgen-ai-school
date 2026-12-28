import { Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import ErrorBoundary from '@/components/shared/ErrorBoundary';
import PageLoader from '@/components/shared/PageLoader';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from '@/routes/AppRoutes';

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
