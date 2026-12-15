import { useEffect, useRef, useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import DiscoveryShell from './components/DiscoveryShell.jsx';
import ReviewForm from './components/ReviewForm.jsx';
import ReviewList from './components/ReviewList.jsx';
import TrackForm from './components/TrackForm.jsx';
import TrackList from './components/TrackList.jsx';
import ArtistProfilePage from './pages/ArtistProfilePage.jsx';
import BlindDiscoveryPage from './pages/BlindDiscoveryPage.jsx';
import FeedPage from './pages/FeedPage.jsx';
import ReviewGatePage from './pages/ReviewGatePage.jsx';

function useSuccessNotice() {
  const [message, setMessage] = useState('');
  const timeoutRef = useRef(null);

  const showSuccess = (nextMessage) => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setMessage(nextMessage);
    timeoutRef.current = window.setTimeout(() => {
      setMessage('');
      timeoutRef.current = null;
    }, 3000);
  };

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  return [message, showSuccess];
}

function SuccessBanner({ message }) {
  if (!message) return null;

  return (
    <div
      className="flex items-center gap-space-sm rounded-lg border border-primary/30 bg-surface-container-high px-space-md py-space-sm text-on-surface shadow-[0_0_16px_rgba(179,98,23,0.2)]"
      role="status"
    >
      <span className="material-symbols-outlined text-primary-fixed-dim" aria-hidden="true">check_circle</span>
      <p className="font-body-md text-body-md">{message}</p>
    </div>
  );
}

function ReviewsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editando, setEditando] = useState(null);
  const [successMessage, showSuccess] = useSuccessNotice();

  const handleSaved = (message) => {
    setEditando(null);
    setRefreshTrigger((current) => current + 1);
    showSuccess(message);
  };

  const handleDeleted = (message) => {
    setRefreshTrigger((current) => current + 1);
    showSuccess(message);
  };

  return (
    <section className="grid gap-space-md" aria-labelledby="reviews-heading">
      <div>
        <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Feedback estructurado</p>
        <h1 id="reviews-heading" className="mt-space-xs font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Reseñas / Evaluar
        </h1>
      </div>
      <SuccessBanner message={successMessage} />
      <ReviewForm
        key={editando?.id ?? 'nuevo'}
        editando={editando}
        refreshTrigger={refreshTrigger}
        onSaved={handleSaved}
        onCancel={() => setEditando(null)}
      />
      <ReviewList
        refreshTrigger={refreshTrigger}
        onEdit={setEditando}
        onDeleted={handleDeleted}
      />
    </section>
  );
}

function TracksPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editando, setEditando] = useState(null);
  const [successMessage, showSuccess] = useSuccessNotice();

  const handleMutation = (message) => {
    setRefreshTrigger((current) => current + 1);
    showSuccess(message);
  };

  const handleSaved = (message) => {
    setEditando(null);
    handleMutation(message);
  };

  return (
    <section className="grid gap-space-md" aria-labelledby="tracks-heading">
      <div>
        <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Catálogo</p>
        <h1 id="tracks-heading" className="mt-space-xs font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Tracks / Maquetas
        </h1>
      </div>
      <SuccessBanner message={successMessage} />
      <TrackForm
        key={editando?.id ?? 'nuevo'}
        editando={editando}
        onSaved={handleSaved}
        onCancel={() => setEditando(null)}
      />
      <TrackList
        refreshTrigger={refreshTrigger}
        onEdit={setEditando}
        onChanged={handleMutation}
      />
    </section>
  );
}

function ManagementSection() {
  const managementLinkClass = ({ isActive }) => (
    `inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-label-md text-label-md transition ${
      isActive
        ? 'border-primary/50 bg-primary-container/20 text-primary'
        : 'border-outline-variant/40 bg-surface-container-high text-on-surface-variant'
    }`
  );

  return (
    <section
      className="mx-auto w-full max-w-[1280px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8"
      aria-labelledby="management-heading"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Módulo CRUD API</p>
          <h1
            id="management-heading"
            className="mt-1 font-headline-lg-mobile text-headline-lg-mobile text-on-surface sm:font-headline-lg sm:text-headline-lg"
          >
            Gestión actual de Garash
          </h1>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Gestión de tracks y reseñas">
          <NavLink to="/management/reviews" end className={managementLinkClass}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">rate_review</span>
            Reseñas
          </NavLink>
          <NavLink to="/management/tracks" end className={managementLinkClass}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">library_music</span>
            Tracks
          </NavLink>
        </nav>
      </div>
      <Outlet />
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<DiscoveryShell />}>
        <Route index element={<Navigate to="/feed" replace />} />
        <Route path="feed" element={<FeedPage />} />
        <Route path="blind-discovery" element={<Navigate to="/blind-discovery/0492" replace />} />
        <Route path="blind-discovery/:trackId" element={<BlindDiscoveryPage />} />
        <Route path="artist-profile" element={<ArtistProfilePage />} />
        <Route element={<ManagementSection />}>
          <Route path="management/reviews" element={<ReviewsPage />} />
          <Route path="management/tracks" element={<TracksPage />} />
        </Route>
        <Route path="reviews" element={<Navigate to="/management/reviews" replace />} />
        <Route path="tracks" element={<Navigate to="/management/tracks" replace />} />
        <Route path="*" element={<Navigate to="/feed" replace />} />
      </Route>
      <Route path="review-gate" element={<Navigate to="/review-gate/0492" replace />} />
      <Route path="review-gate/:trackId" element={<ReviewGatePage />} />
    </Routes>
  );
}

export default App;
