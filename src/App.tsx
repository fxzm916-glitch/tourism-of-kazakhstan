import { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { Panel02Accommodation } from './pages/Panel02Accommodation';

const Panel03Stars = lazy(() =>
  import('./pages/Panel03Stars').then((m) => ({ default: m.Panel03Stars }))
);
const Panel04Brands = lazy(() =>
  import('./pages/Panel04Brands').then((m) => ({ default: m.Panel04Brands }))
);
const Panel05Capacity = lazy(() =>
  import('./pages/Panel05Capacity').then((m) => ({ default: m.Panel05Capacity }))
);
const Panel06Awards = lazy(() =>
  import('./pages/Panel06Awards').then((m) => ({ default: m.Panel06Awards }))
);
const Panel07Eco = lazy(() =>
  import('./pages/Panel07Eco').then((m) => ({ default: m.Panel07Eco }))
);
const Panel08Halal = lazy(() =>
  import('./pages/Panel08Halal').then((m) => ({ default: m.Panel08Halal }))
);
const Panel09Destinations = lazy(() =>
  import('./pages/Panel09Destinations').then((m) => ({ default: m.Panel09Destinations }))
);
const Panel10Economy = lazy(() =>
  import('./pages/Panel10Economy').then((m) => ({ default: m.Panel10Economy }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16">
      <div className="border border-[#241A2E]/12 bg-[#F7F3ED]/60 p-8">
        <div className="h-3 w-40 bg-[#241A2E]/10 mb-4" />
        <div className="h-9 w-80 bg-[#241A2E]/12 mb-6" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="h-24 bg-[#FFFFFF] border border-[#241A2E]/10" />
          <div className="h-24 bg-[#FFFFFF] border border-[#241A2E]/10" />
          <div className="h-24 bg-[#FFFFFF] border border-[#241A2E]/10" />
          <div className="h-24 bg-[#FFFFFF] border border-[#241A2E]/10" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <ErrorBoundary>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<Panel02Accommodation />} />
                <Route path="/stars" element={<Panel03Stars />} />
                <Route path="/brands" element={<Panel04Brands />} />
                <Route path="/capacity" element={<Panel05Capacity />} />
                <Route path="/awards" element={<Panel06Awards />} />
                <Route path="/eco" element={<Panel07Eco />} />
                <Route path="/halal" element={<Panel08Halal />} />
                <Route path="/destinations" element={<Panel09Destinations />} />
                <Route path="/economy" element={<Panel10Economy />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}
