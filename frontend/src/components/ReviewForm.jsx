import { useEffect, useState } from 'react';
import { create, update } from '../services/reviews.service.js';
import { getAll as getAllTracks } from '../services/tracks.service.js';

const initialForm = {
  track_id: '',
  reviewer_id: '',
  rating_normalized: 0,
  comment: '',
  reviewer_zone: '',
};

const fieldClassName = 'mt-2 w-full rounded-lg border border-white/10 bg-surface-container-highest px-3 py-3 font-body-md text-body-md text-on-surface outline-none transition focus:border-tertiary focus:ring-2 focus:ring-tertiary/30';
const labelClassName = 'block font-label-md text-label-md text-on-surface-variant';

function ReviewForm({ editando, onSaved, onCancel, refreshTrigger }) {
  const isEditing = Boolean(editando?.id);
  const [form, setForm] = useState(() => (
    editando
      ? {
          track_id: editando.track_id,
          reviewer_id: editando.reviewer_id,
          rating_normalized: editando.rating_normalized,
          comment: editando.comment || '',
          reviewer_zone: editando.reviewer_zone,
        }
      : initialForm
  ));
  const [tracks, setTracks] = useState([]);
  const [loadingTracks, setLoadingTracks] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    const loadTracks = async () => {
      setLoadingTracks(true);
      try {
        const data = await getAllTracks();
        if (isCurrent) setTracks(data);
      } catch (requestError) {
        if (isCurrent) {
          setError(requestError.response?.data?.message || requestError.message || 'No se pudieron cargar los tracks.');
        }
      } finally {
        if (isCurrent) setLoadingTracks(false);
      }
    };

    loadTracks();
    return () => {
      isCurrent = false;
    };
  }, [refreshTrigger]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.rating_normalized) {
      setError('Seleccioná una calificación del 1 al 10.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const payload = { ...form, rating_normalized: Number(form.rating_normalized) };
      if (isEditing) {
        await update(editando.id, payload);
      } else {
        await create(payload);
      }
      setForm(initialForm);
      onSaved(isEditing ? 'Reseña actualizada.' : 'Reseña creada.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'No se pudo guardar la reseña.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-space-md rounded-xl border border-white/[0.08] bg-surface-container-low/90 p-space-md shadow-lg backdrop-blur-xl"
    >
      <label className={labelClassName}>
        Track
        <select
          name="track_id"
          value={form.track_id}
          onChange={handleChange}
          required
          disabled={loadingTracks || tracks.length === 0}
          className={fieldClassName}
        >
          <option value="">{loadingTracks ? 'Cargando tracks...' : 'Seleccioná un track'}</option>
          {tracks.map((track) => (
            <option key={track.id} value={track.id}>
              {track.title} · {track.zone}
            </option>
          ))}
        </select>
      </label>

      <div>
        <div className="mb-space-sm flex items-center justify-between gap-space-sm">
          <span className={labelClassName}>Calificación</span>
          <span className="font-label-sm text-label-sm tabular-nums text-primary-fixed-dim">
            {form.rating_normalized ? `${form.rating_normalized} / 10` : '1–10'}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-space-xs sm:grid-cols-10" role="group" aria-label="Calificación del 1 al 10">
          {Array.from({ length: 10 }, (_, index) => {
            const rating = index + 1;
            const isSelected = Number(form.rating_normalized) === rating;
            return (
              <button
                key={rating}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setForm((currentForm) => ({ ...currentForm, rating_normalized: rating }))}
                className={`min-h-12 rounded-lg font-headline-sm text-headline-sm transition active:scale-95 ${
                  isSelected
                    ? 'bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(179,98,23,0.35)]'
                    : 'bg-surface-container-high text-on-surface hover:bg-surface-bright'
                }`}
              >
                {rating}
              </button>
            );
          })}
        </div>
      </div>

      <label className={labelClassName}>
        ID de quien reseña
        <input
          name="reviewer_id"
          value={form.reviewer_id}
          onChange={handleChange}
          required
          className={fieldClassName}
        />
      </label>

      <label className={labelClassName}>
        Zona de quien reseña
        <input
          name="reviewer_zone"
          value={form.reviewer_zone}
          onChange={handleChange}
          required
          className={fieldClassName}
        />
      </label>

      <label className={labelClassName}>
        Crítica constructiva
        <textarea
          name="comment"
          value={form.comment}
          onChange={handleChange}
          required
          rows="4"
          className={`${fieldClassName} resize-y`}
        />
      </label>

      {error && <p className="rounded-lg border border-error/30 bg-error-container/20 p-space-sm font-body-sm text-body-sm text-error" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={saving || loadingTracks || tracks.length === 0}
        className="min-h-12 rounded-full bg-primary px-space-lg font-label-lg text-label-lg text-on-primary transition hover:shadow-[0_0_16px_rgba(179,98,23,0.45)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Enviar reseña'}
      </button>
      {isEditing && (
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="min-h-11 rounded-full border border-white/10 bg-white/[0.05] px-space-md font-label-md text-label-md text-on-surface-variant transition hover:border-white/20 hover:text-on-surface disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancelar edición
        </button>
      )}
    </form>
  );
}

export default ReviewForm;
