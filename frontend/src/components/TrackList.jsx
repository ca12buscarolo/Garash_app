import { useEffect, useState } from 'react';
import { getAll, update } from '../services/tracks.service.js';

function TrackList({ refreshTrigger, onEdit, onChanged }) {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadTracks = async () => {
      setLoading(true);
      setError(null);
      setActionError(null);
      try {
        const data = await getAll();
        if (isCurrent) setTracks(data);
      } catch {
        if (isCurrent) setError(true);
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    loadTracks();
    return () => {
      isCurrent = false;
    };
  }, [refreshTrigger, retryTrigger]);

  const handleStatusChange = async (track, status) => {
    setActionError(null);
    setUpdatingId(track.id);
    try {
      await update(track.id, { status });
      onChanged(status === 'approved' ? 'Track aprobado.' : 'Track pausado / rechazado.');
    } catch (requestError) {
      setActionError(requestError.response?.data?.message || requestError.message || 'No se pudo actualizar el estado del track.');
    } finally {
      setUpdatingId(null);
    }
  };

  const visibleTracks = tracks.filter((track) => {
    if (filter === 'approved') return track.status === 'approved';
    if (filter === 'pending') return track.status === 'pending';
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center gap-space-sm py-space-md text-on-surface-variant" role="status" aria-live="polite">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" aria-hidden="true" />
        <span className="font-body-md text-body-md">Cargando tracks de la escena local…</span>
      </div>
    );
  }

  if (error !== null) {
    return (
      <div className="grid gap-space-md rounded-xl border border-error/40 bg-error-container p-space-md text-on-error-container" role="alert">
        <p className="font-body-md text-body-md">No se pudieron cargar los datos. Intentá de nuevo.</p>
        <button
          type="button"
          onClick={() => setRetryTrigger((current) => current + 1)}
          className="min-h-11 w-fit rounded-full border border-on-error-container/30 px-space-md font-label-md text-label-md text-on-error-container transition hover:bg-on-error-container/10 active:scale-[0.97]"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div className="rounded-xl border border-white/[0.08] bg-surface-container-low p-space-lg text-on-surface" role="status">
        <p className="font-body-md text-body-md">No hay maquetas cargadas todavía. Subí la primera.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-space-md">
      <div className="flex flex-wrap gap-space-sm" role="tablist" aria-label="Filtrar tracks por estado">
        {[
          { value: 'all', label: 'Todos' },
          { value: 'approved', label: 'Aprobados' },
          { value: 'pending', label: 'Pendientes' },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={`min-h-10 rounded-full px-space-md font-label-md text-label-md transition ${
              filter === option.value
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {actionError && <p className="rounded-lg border border-error/30 bg-error-container/20 p-space-md text-error" role="alert">{actionError}</p>}
      {visibleTracks.length === 0 && (
        <p className="font-body-md text-body-md text-on-surface-variant">
          No hay maquetas en este filtro.
        </p>
      )}

      {visibleTracks.map((track) => (
        <article
          key={track.id}
          className="rounded-xl border border-white/[0.08] bg-surface-container-low/90 p-space-md shadow-lg backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-start justify-between gap-space-sm">
            <div className="min-w-0">
              <h3 className="font-headline-md text-headline-md text-on-surface">{track.title}</h3>
              <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{track.genre}</p>
            </div>
            <span className="rounded-full border border-white/[0.08] bg-surface-container-high px-3 py-1 font-label-sm text-label-sm uppercase text-primary-fixed-dim">
              {track.status}
            </span>
          </div>
          <dl className="mt-space-md grid grid-cols-2 gap-space-sm border-t border-white/[0.06] pt-space-md">
            <div>
              <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant">Zona</dt>
              <dd className="mt-1 font-body-md text-body-md text-on-surface">{track.zone}</dd>
            </div>
            <div>
              <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant">Duración</dt>
              <dd className="mt-1 font-body-md text-body-md tabular-nums text-on-surface">{track.duration_sec} s</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant">Reseñas</dt>
              <dd className="mt-1 font-body-md text-body-md tabular-nums text-on-surface">{track.review_count}</dd>
            </div>
          </dl>
          <div className="mt-space-md flex flex-wrap justify-end gap-space-sm border-t border-white/[0.06] pt-space-md">
            <button
              type="button"
              onClick={() => onEdit(track)}
              className="min-h-11 rounded-full border border-white/10 bg-white/[0.05] px-space-md font-label-md text-label-md text-on-surface transition hover:border-primary/50 hover:text-primary-fixed-dim active:scale-[0.97]"
            >
              Editar
            </button>
            {track.status === 'approved' ? (
              <button
                type="button"
                onClick={() => handleStatusChange(track, 'rejected')}
                disabled={updatingId === track.id}
                className="min-h-11 rounded-full border border-secondary/30 bg-secondary-container/40 px-space-md font-label-md text-label-md text-on-secondary-container transition hover:bg-secondary-container active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {updatingId === track.id ? 'Actualizando...' : 'Pausar / Rechazar'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleStatusChange(track, 'approved')}
                disabled={updatingId === track.id}
                className="min-h-11 rounded-full bg-primary-container px-space-md font-label-md text-label-md text-on-primary-container transition hover:shadow-[0_0_16px_rgba(179,98,23,0.35)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {updatingId === track.id ? 'Actualizando...' : 'Aprobar'}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default TrackList;
