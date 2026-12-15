import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DemoNotice from '../components/DemoNotice.jsx';
import Waveform from '../components/Waveform.jsx';
import { feedbackTags } from '../data/discovery-demo.js';

const ratingLabels = {
  1: 'Muy bajo',
  2: 'Deficiente',
  3: 'Flojo',
  4: 'Mejorable',
  5: 'Aceptable',
  6: 'Correcto',
  7: 'Bueno',
  8: 'Notable',
  9: 'Sobresaliente',
  10: 'Obra maestra',
};

function ReviewGatePage() {
  const { trackId = '0492' } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(8);
  const [selectedTags, setSelectedTags] = useState(['Producción impecable', 'Voz auténtica']);
  const [comment, setComment] = useState('Gran balance de frecuencias y reverb espacial en los sintes.');
  const [error, setError] = useState('');

  const toggleTag = (tag) => {
    setSelectedTags((current) => (
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    ));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedComment = comment.trim();
    if (trimmedComment.length < 20) {
      setError('La crítica constructiva debe tener al menos 20 caracteres.');
      return;
    }

    navigate('/artist-profile', {
      state: {
        rating,
        comment: trimmedComment,
        tags: selectedTags,
        trackId,
        demoReview: true,
      },
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-on-background">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-tertiary-container/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full bg-primary-container/10 blur-[130px]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-outline-variant/20 bg-surface-container/90 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to={`/blind-discovery/${trackId}`}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container-high/80 px-3.5 py-2 font-label-md text-label-md text-on-surface-variant transition hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
              Volver
            </Link>
            <span className="hidden h-5 w-px bg-outline-variant/40 sm:block" />
            <span className="truncate font-headline-sm text-headline-sm text-on-surface">Evaluación del track</span>
          </div>
          <span className="hidden items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-low px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant sm:inline-flex">
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">lock</span>
            Review Gate demo
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-5">
          <DemoNotice />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <section className="flex flex-col gap-5 lg:col-span-6" aria-labelledby="gate-heading">
            <div className="flex flex-col gap-5 rounded-2xl border border-outline-variant/40 bg-surface-container/75 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-container/15 px-3 py-1 font-label-sm text-label-sm text-primary">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">verified</span>
                  PASO DE DEMOSTRACIÓN
                </span>
                <span className="font-label-sm text-label-sm text-tertiary">ESCUCHA DE MUESTRA · 30 s</span>
              </div>
              <div>
                <h1 id="gate-heading" className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface sm:font-headline-lg sm:text-headline-lg">
                  Muestra finalizada
                </h1>
                <p className="mt-2 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  En la experiencia prevista, una devolución constructiva habilita la revelación de la identidad del artista.
                </p>
              </div>

              <div className="space-y-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest/90 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-label-md text-label-md text-on-surface">
                    <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">graphic_eq</span>
                    Espectrograma · Track #{trackId}
                  </span>
                  <span className="font-mono font-label-sm text-label-sm text-on-surface-variant">00:30 / 00:30</span>
                </div>
                <div className="rounded-lg bg-surface-container-low px-3 py-3">
                  <Waveform activeBars={24} className="h-20" />
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-container-highest">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-primary-container via-primary to-tertiary" />
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-tertiary/25 bg-surface-container-low/90 p-4">
                <span className="material-symbols-outlined mt-0.5 shrink-0 text-[20px] text-tertiary" aria-hidden="true">shield_lock</span>
                <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                  <strong className="font-semibold text-on-surface">Regla prevista:</strong> el feedback es obligatorio antes de revelar la identidad. El gate y la revelación todavía no están conectados a la API.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-primary/25 bg-surface-container-low/85 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary-container/20 text-primary">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">workspace_premium</span>
              </span>
              <div>
                <span className="font-label-sm text-label-sm text-primary">RECOMPENSA · REFERENCIA VISUAL</span>
                <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
                  El diseño contempla puntos para quien evalúa; no se otorgan en esta demo.
                </p>
              </div>
            </div>
          </section>

          <section className="lg:col-span-6">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 rounded-2xl border border-outline-variant/40 bg-surface-container/75 p-5 shadow-2xl backdrop-blur-xl sm:p-7"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Calificación acústica</h2>
                  <span className="font-label-md text-label-md text-primary">{rating} / 10 · {ratingLabels[rating]}</span>
                </div>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-10" role="group" aria-label="Calificación acústica del 1 al 10">
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((score) => (
                    <button
                      key={score}
                      type="button"
                      aria-pressed={rating === score}
                      onClick={() => setRating(score)}
                      className={`min-h-11 rounded-lg border font-label-lg text-label-lg transition active:scale-95 ${
                        rating === score
                          ? 'border-primary bg-primary-container text-on-primary-container shadow-lg'
                          : 'border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:border-primary/50 hover:text-on-surface'
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">Desglose rápido</h2>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">OPCIONAL · MÚLTIPLE</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {feedbackTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleTag(tag)}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 font-label-md text-label-md transition active:scale-95 ${
                          isSelected
                            ? 'border-primary bg-primary-container/20 text-primary'
                            : 'border-outline-variant/50 bg-surface-container-low text-on-surface-variant hover:border-secondary/60 hover:text-on-surface'
                        }`}
                      >
                        {isSelected && <span className="material-symbols-outlined text-[16px]" aria-hidden="true">check</span>}
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="constructive-comment" className="font-headline-sm text-headline-sm text-on-surface">
                    Crítica constructiva
                  </label>
                  <span className={`font-label-sm text-label-sm tabular-nums ${comment.trim().length >= 20 ? 'text-tertiary' : 'text-error'}`}>
                    {comment.trim().length} / 20 mín.
                  </span>
                </div>
                <textarea
                  id="constructive-comment"
                  value={comment}
                  aria-describedby={error ? 'constructive-comment-error' : undefined}
                  aria-invalid={Boolean(error)}
                  onChange={(event) => {
                    setComment(event.target.value);
                    if (error) setError('');
                  }}
                  required
                  rows={4}
                  placeholder="Describe el balance tonal, la dinámica, la mezcla o los arreglos..."
                  className="w-full resize-y rounded-xl border border-outline-variant/50 bg-surface-container-lowest/90 p-4 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-tertiary/30"
                />
                {error && (
                  <p id="constructive-comment-error" className="font-body-sm text-body-sm text-error" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-primary-container px-6 py-4 font-label-lg text-label-lg text-on-primary-container shadow-lg transition hover:bg-primary active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">lock_open</span>
                  Enviar reseña y ver perfil demo
                </button>
                <p className="flex items-center justify-center gap-1.5 text-center font-body-sm text-body-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[15px] text-tertiary" aria-hidden="true">info</span>
                  Esta acción solo cambia de pantalla; no envía datos al backend.
                </p>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

export default ReviewGatePage;
