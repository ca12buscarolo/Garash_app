import { useEffect, useState } from 'react';
import { getAll, remove } from '../services/reviews.service.js';

function ReviewList({ refreshTrigger, onEdit, onDeleted }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadReviews = async () => {
      setLoading(true);
      setError(null);
      setActionError(null);
      try {
        const data = await getAll();
        if (isCurrent) setReviews(data);
      } catch {
        if (isCurrent) setError(true);
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    loadReviews();
    return () => {
      isCurrent = false;
    };
  }, [refreshTrigger, retryTrigger]);

  const handleRemove = async (review) => {
    if (!window.confirm('¿Querés eliminar esta reseña?')) return;

    setActionError(null);
    setRemovingId(review.id);
    try {
      await remove(review.id);
      onDeleted('Reseña eliminada.');
    } catch (requestError) {
      setActionError(requestError.response?.data?.message || requestError.message || 'No se pudo eliminar la reseña.');
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-space-sm py-space-md text-on-surface-variant" role="status" aria-live="polite">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" aria-hidden="true" />
        <span className="font-body-md text-body-md">Cargando reseñas…</span>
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

  if (reviews.length === 0) {
    return (
      <div className="rounded-xl border border-white/[0.08] bg-surface-container-low p-space-lg text-on-surface" role="status">
        <p className="font-body-md text-body-md">Todavía no hay reseñas en esta zona. Evaluá el primer track.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-space-md">
      {actionError && <p className="rounded-lg border border-error/30 bg-error-container/20 p-space-md text-error" role="alert">{actionError}</p>}
      {reviews.map((review) => (
        <article
          key={review.id}
          className="rounded-xl border border-white/[0.08] bg-surface-container-low/90 p-space-md shadow-lg backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-space-sm">
            <div>
              <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">Track</p>
              <p className="mt-1 break-all font-body-md text-body-md text-on-surface">{review.track_id}</p>
            </div>
            <span className="shrink-0 rounded-full bg-secondary-container px-3 py-1 font-label-md text-label-md tabular-nums text-on-secondary-container">
              {review.rating_normalized} / 10
            </span>
          </div>
          <p className="mt-space-md whitespace-pre-wrap font-body-md text-body-md leading-relaxed text-on-surface">
            {review.comment}
          </p>
          <p className="mt-space-md border-t border-white/[0.06] pt-space-sm font-label-sm text-label-sm uppercase text-secondary">
            {review.reviewer_zone}
          </p>
          <div className="mt-space-md flex justify-end gap-space-sm">
            <button
              type="button"
              onClick={() => onEdit(review)}
              className="min-h-11 rounded-full border border-white/10 bg-white/[0.05] px-space-md font-label-md text-label-md text-on-surface transition hover:border-primary/50 hover:text-primary-fixed-dim active:scale-[0.97]"
            >
              Editar
            </button>
            <button
              type="button"
              onClick={() => handleRemove(review)}
              disabled={removingId === review.id}
              className="min-h-11 rounded-full border border-error/30 bg-error-container/20 px-space-md font-label-md text-label-md text-error transition hover:bg-error-container/40 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {removingId === review.id ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ReviewList;
