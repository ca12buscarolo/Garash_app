import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import DemoNotice from '../components/DemoNotice.jsx';
import Waveform from '../components/Waveform.jsx';
import { demoArtist } from '../data/discovery-demo.js';

function ArtistProfilePage() {
  const { state } = useLocation();
  const [following, setFollowing] = useState(false);
  const [shareMessage, setShareMessage] = useState('');
  const rating = state?.demoReview ? state.rating : 8;
  const comment = state?.demoReview ? state.comment : 'Excelente textura analógica en el bajo y una atmósfera nocturna muy lograda.';

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: `Garash · ${demoArtist.name}`, url: window.location.href });
        setShareMessage('Perfil compartido.');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setShareMessage('Enlace copiado al portapapeles.');
      } else {
        setShareMessage('Compartir no está disponible en este navegador.');
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
      setShareMessage('No se pudo compartir el perfil. Inténtalo nuevamente.');
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-4 py-5 sm:px-6 sm:py-7 lg:gap-6 lg:px-8">
      <DemoNotice />

      <section className="flex flex-col gap-4 rounded-2xl border border-tertiary/30 bg-tertiary-container/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tertiary-container/25 text-tertiary">
            <span className="material-symbols-outlined" aria-hidden="true">lock_open</span>
          </span>
          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-tertiary">
              {state?.demoReview ? 'REVIEW GATE · DEMOSTRACIÓN' : 'PERFIL REVELADO · DATOS DE EJEMPLO'}
            </p>
            <h1 className="mt-1 font-headline-sm text-headline-sm text-on-surface">
              {state?.demoReview
                ? `Evaluación ${rating}/10 completada; se muestra un perfil de ejemplo.`
                : 'Identidad de artista visible en este ejemplo.'}
            </h1>
          </div>
        </div>
        {state?.demoReview && (
          <span className="shrink-0 rounded-full bg-primary-container/20 px-3 py-1.5 font-label-md text-label-md text-primary">
            +25 pts · referencia
          </span>
        )}
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="space-y-5 lg:col-span-7">
          <article className="overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface-container/80 shadow-2xl backdrop-blur-xl">
            <div className="relative h-52 overflow-hidden bg-gradient-to-br from-tertiary-container/40 via-surface-container-high to-primary-container/30 sm:h-64">
              <img
                src={demoArtist.imageUrl}
                alt={`Imagen de ejemplo para ${demoArtist.name}`}
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 sm:left-6 sm:right-6">
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-surface-container-highest/85 px-3 py-1 font-label-sm text-label-sm text-tertiary backdrop-blur-md">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">location_on</span>
                  {demoArtist.zone}
                </span>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface sm:font-headline-lg sm:text-headline-lg">
                  {demoArtist.name}
                </h2>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap gap-2">
                {demoArtist.genres.map((genre) => (
                  <span key={genre} className="rounded-full border border-outline-variant/40 bg-surface-container-high px-3 py-1 font-label-md text-label-md text-primary">
                    {genre}
                  </span>
                ))}
              </div>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">{demoArtist.bio}</p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  aria-pressed={following}
                  onClick={() => setFollowing((current) => !current)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 font-label-lg text-label-lg transition active:scale-95 ${
                    following
                      ? 'bg-tertiary-container text-on-tertiary-container'
                      : 'bg-primary-container text-on-primary-container hover:bg-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {following ? 'check' : 'person_add'}
                  </span>
                  {following ? 'Siguiendo · demo' : 'Seguir · demo'}
                </button>
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-container-high px-4 py-2.5 font-label-md text-label-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">album</span>
                  Bandcamp no conectado
                </span>
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-container-high px-4 py-2.5 font-label-md text-label-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">photo_camera</span>
                  Redes no conectadas
                </span>
              </div>
            </div>
          </article>

          <section className="space-y-4 rounded-2xl border border-primary/25 bg-surface-container-high/80 p-5 shadow-2xl sm:p-6" aria-labelledby="master-audio-heading">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-label-sm text-label-sm tracking-widest text-tertiary">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-tertiary" />
                AUDIO MASTER · SOLO REFERENCIA
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">{demoArtist.trackDuration}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 id="master-audio-heading" className="font-headline-md text-headline-md text-on-surface">{demoArtist.trackTitle}</h3>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{demoArtist.name} · audio no conectado</p>
              </div>
              <button
                type="button"
                disabled
                aria-label="Audio master no conectado"
                title="El archivo de audio aún no está configurado"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container opacity-70"
              >
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">play_arrow</span>
              </button>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg bg-surface-container-lowest/70 px-3 py-2">
                <Waveform activeBars={14} className="h-14" />
              </div>
              <div className="flex justify-between font-label-sm text-label-sm tabular-nums text-on-surface-variant">
                <span>00:00</span>
                <span>{demoArtist.trackDuration}</span>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <section className="space-y-4 rounded-2xl border border-outline-variant/40 bg-surface-container/80 p-5 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-label-lg text-label-lg text-primary">TU RESEÑA DE DESBLOQUEO</h3>
              <span className="rounded-full bg-primary-container/20 px-2.5 py-1 font-label-sm text-label-sm text-primary">
                {rating} / 10
              </span>
            </div>
            <blockquote className="border-l-2 border-primary py-1 pl-4 font-body-md text-body-md italic text-on-surface">
              “{comment}”
            </blockquote>
            <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[17px] text-tertiary" aria-hidden="true">verified</span>
              Reseña de demostración · no guardada
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-outline-variant/40 bg-surface-container/80 p-5 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-label-lg text-label-lg text-on-surface">MÉTRICAS ZONALES · DEMO</h3>
              <span className="material-symbols-outlined text-tertiary" aria-hidden="true">analytics</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between gap-2 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Exposición propuesta</span>
                <span className="tabular-nums text-on-surface">19 / 50 escuchas</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-surface-container-highest">
                <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-tertiary-container to-primary-container" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-outline-variant/30 bg-surface-container-high/60 p-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant">PROMEDIO ZONAL</p>
                <p className="mt-1 font-headline-md text-headline-md tabular-nums text-primary">8.4 / 10</p>
              </div>
              <div className="rounded-xl border border-outline-variant/30 bg-surface-container-high/60 p-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant">AUDIENCIA ACTIVA</p>
                <p className="mt-1 font-headline-md text-headline-md tabular-nums text-tertiary">62 oyentes</p>
              </div>
            </div>
          </section>

          <div className="space-y-3">
            <Link
              to="/feed"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-container px-6 py-3.5 font-label-lg text-label-lg text-on-primary-container transition hover:bg-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">explore</span>
              Continuar explorando
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-outline-variant/50 bg-surface-container-high px-6 py-3.5 font-label-lg text-label-lg text-on-surface transition hover:border-tertiary hover:text-tertiary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">share</span>
              Compartir perfil
            </button>
            {shareMessage && <p className="font-body-sm text-body-sm text-on-surface-variant" role="status">{shareMessage}</p>}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ArtistProfilePage;
