import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppRoute } from './types';
import { Loader2 } from 'lucide-react';

// Lazy load modules for better initial performance
const Dashboard = lazy(() => import('./modules/Dashboard'));
const Infrastructure = lazy(() => import('./modules/Infrastructure'));
const Evaluations = lazy(() => import('./modules/Evaluations'));
const Toolbox = lazy(() => import('./modules/Toolbox'));

const LoadingScreen = () => (
  <div className="h-full w-full flex flex-col items-center justify-center space-y-4">
    <Loader2 className="animate-spin text-indigo-500" size={48} />
    <p className="text-gray-400 font-medium animate-pulse">Initializing Nexus Subsystems...</p>
  </div>
);

const EmptyModule = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
    <div className="w-16 h-16 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center mb-4">
      <span className="text-2xl">🚧</span>
    </div>
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="text-gray-400 max-w-sm">This module is currently in the deployment pipeline. Check back soon for full integration.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Layout>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path={AppRoute.DASHBOARD} element={<Dashboard />} />
          <Route path={AppRoute.INFRASTRUCTURE} element={<Infrastructure />} />
          <Route path={AppRoute.TOOLBOX} element={<Toolbox />} />
          <Route path={AppRoute.EVALUATIONS} element={<Evaluations />} />
          <Route path={AppRoute.PIPELINES} element={<EmptyModule title="CI/CD Pipelines" />} />
          <Route path={AppRoute.AI_PLAYGROUND} element={<EmptyModule title="AI Playground" />} />
          <Route path={AppRoute.MONITORING} element={<EmptyModule title="Observability Hub" />} />
          <Route path={AppRoute.SETTINGS} element={<EmptyModule title="Settings & Config" />} />
          <Route path="*" element={<Navigate to={AppRoute.DASHBOARD} replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};

export default App;