import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext.jsx';
import Navigation from './components/Navigation.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const Quiz = lazy(() => import('./pages/Quiz.jsx'));
const Favorites = lazy(() => import('./pages/Favorites.jsx'));
const Progress = lazy(() => import('./pages/Progress.jsx'));
const ExamPractice = lazy(() => import('./pages/ExamPractice.jsx'));
const Redemittel = lazy(() => import('./pages/Redemittel.jsx'));

function PageLoader() {
  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <div className="min-h-screen bg-canvas text-ink">
          <Navigation />
          <div className="lg:pl-60">
            <main className="mx-auto max-w-[1440px] px-4 py-5 pb-24 sm:px-6 lg:px-8 md:pb-10">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/progress" element={<Progress />} />
                  <Route path="/exam" element={<ExamPractice />} />
                  <Route path="/redemittel" element={<Redemittel />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </div>
      </HashRouter>
    </AppStateProvider>
  );
}
