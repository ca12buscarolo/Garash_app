import { useEffect, useRef, useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import ReviewForm from './components/ReviewForm.jsx';
import ReviewList from './components/ReviewList.jsx';
import TrackForm from './components/TrackForm.jsx';
import TrackList from './components/TrackList.jsx';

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

function AppLayout() {
  const navLinkClassName = ({ isActive }) => (
    `flex min-h-12 flex-1 items-center justify-center gap-space-sm rounded-full px-3 font-label-md text-label-md transition active:scale-[0.97] ${
      isActive
        ? 'bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(179,98,23,0.3)]'
        : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
    }`
  );

  return (
    <div className="min-h-screen bg-background text-on-background">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-surface-container-lowest/90 pt-[env(safe-area-inset-top)] shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-margin sm:px-margin-tablet">
          <div>
            <p className="font-headline-sm text-headline-sm tracking-tight text-on-surface">GARASH</p>
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Música local
            </p>
          </div>
          <span className="material-symbols-outlined text-primary-fixed-dim" aria-hidden="true">
            graphic_eq
          </span>
        </div>
      </header>

      <main className="mx-auto min-h-screen max-w-3xl px-margin pb-32 pt-24 sm:px-margin-tablet">
        <Outlet />
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-surface-container-lowest/90 px-margin pt-space-sm pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl"
        aria-label="Navegación principal"
      >
        <div className="mx-auto flex max-w-md gap-space-sm">
          <NavLink to="/reviews" className={navLinkClassName}>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">rate_review</span>
            <span>Reseñas / Evaluar</span>
          </NavLink>
          <NavLink to="/tracks" className={navLinkClassName}>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">library_music</span>
            <span>Tracks / Maquetas</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/reviews" replace />} />
        <Route path="reviews" element={<ReviewsPage />} />
        <Route path="tracks" element={<TracksPage />} />
        <Route path="*" element={<Navigate to="/reviews" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
