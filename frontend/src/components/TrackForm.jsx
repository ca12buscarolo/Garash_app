import { useState } from 'react';
import { create, update } from '../services/tracks.service.js';

const initialForm = {
  artist_id: '',
  title: '',
  genre: '',
  zone: '',
  audio_url: '',
  duration_sec: '',
};

const fieldClassName = 'mt-2 w-full rounded-lg border border-white/10 bg-surface-container-highest px-3 py-3 font-body-md text-body-md text-on-surface outline-none transition focus:border-tertiary focus:ring-2 focus:ring-tertiary/30';
const labelClassName = 'block font-label-md text-label-md text-on-surface-variant';

function TrackForm({ editando, onSaved, onCancel }) {
  const isEditing = Boolean(editando?.id);
  const [form, setForm] = useState(() => (
    editando
      ? {
          artist_id: editando.artist_id,
          title: editando.title,
          genre: editando.genre,
          zone: editando.zone,
          audio_url: editando.audio_url,
          duration_sec: String(editando.duration_sec),
        }
      : initialForm
  ));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const duration = Number(form.duration_sec);
    if (!Number.isInteger(duration) || duration < 30 || duration > 60) {
      setError('La duración debe ser un número entero entre 30 y 60 segundos.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const payload = { ...form, duration_sec: duration };
      if (isEditing) {
        await update(editando.id, payload);
      } else {
        await create(payload);
      }
      setForm(initialForm);
      onSaved(isEditing ? 'Track actualizado.' : 'Track creado.');
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'No se pudo guardar el track.');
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
        Artista
        <select name="artist_id" value={form.artist_id} onChange={handleChange} required className={fieldClassName}>
          <option value="">Seleccioná un artista</option>
          <option value="profile-01">profile-01</option>
          <option value="profile-02">profile-02</option>
        </select>
      </label>

      <label className={labelClassName}>
        Título
        <input name="title" value={form.title} onChange={handleChange} required className={fieldClassName} />
      </label>

      <label className={labelClassName}>
        Género
        <input name="genre" value={form.genre} onChange={handleChange} required className={fieldClassName} />
      </label>

      <label className={labelClassName}>
        Zona
        <input name="zone" value={form.zone} onChange={handleChange} required className={fieldClassName} />
      </label>

      <label className={labelClassName}>
        URL del audio
        <input
          name="audio_url"
          type="url"
          value={form.audio_url}
          onChange={handleChange}
          required
          className={fieldClassName}
        />
      </label>

      <label className={labelClassName}>
        Duración (30–60 segundos)
        <input
          name="duration_sec"
          type="number"
          min="30"
          max="60"
          step="1"
          value={form.duration_sec}
          onChange={handleChange}
          required
          className={fieldClassName}
        />
      </label>

      {error && <p className="rounded-lg border border-error/30 bg-error-container/20 p-space-sm font-body-sm text-body-sm text-error" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={saving}
        className="min-h-12 rounded-full bg-primary px-space-lg font-label-lg text-label-lg text-on-primary transition hover:shadow-[0_0_16px_rgba(179,98,23,0.45)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear track'}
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

export default TrackForm;
