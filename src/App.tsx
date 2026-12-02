import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SiteProvider } from './lib/site-context';
import Home from './pages/Home';

const Programme = lazy(() => import('./pages/Programme'));
const EventDetail = lazy(() => import('./pages/EventDetail'));
const Sound = lazy(() => import('./pages/Sound'));
const Artists = lazy(() => import('./pages/Artists'));
const ArtistDetail = lazy(() => import('./pages/ArtistDetail'));
const Collective = lazy(() => import('./pages/Collective'));
const Archive = lazy(() => import('./pages/Archive'));
const Merch = lazy(() => import('./pages/Merch'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      <span className="mono">TUNING SIGNAL…</span>
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/programme" element={<Programme />} />
              <Route path="/programme/:slug" element={<EventDetail />} />
              <Route path="/sound" element={<Sound />} />
              <Route path="/artists" element={<Artists />} />
              <Route path="/artists/:id" element={<ArtistDetail />} />
              <Route path="/collective" element={<Collective />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/merch" element={<Merch />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </SiteProvider>
  );
}
