import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DemoNotice from '../components/DemoNotice.jsx';
import Waveform from '../components/Waveform.jsx';
import { demoTracks } from '../data/discovery-demo.js';

const zones = [
  { id: 'Palermo', label: 'Palermo, CABA (3.2 km)', icon: 'location_on' },
  { id: 'Villa Crespo', label: 'Villa Crespo (+1.4 km)', icon: 'near_me' },
  { id: 'all', label: 'Toda la red (18)', icon: 'public' },
];

function QueueTrackCard({ track, onOpen }) {
  const isFinal = track.progress >= 49;
  const isNew = track.progress < 10;

  return (
    <article className="flex flex-col justify-between gap-5 rounded-2xl border border-outline-variant/30 bg-surface-container/80 p-5 backdrop-blur-xl transition hover:border-primary/40 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-surface-container-highest text-primary">
            <span className="material-symbols-outlined" aria-hidden="true">album</span>
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Track #{track.id}</h3>
              <span className={`rounded-full border px-2 py-0.5 font-label-sm text-label-sm ${
                isFinal
                  ? 'border-error/40 bg-error-container/30 text-error'
                  : isNew
                    ? 'border-tertiary/30 bg-tertiary-container/15 text-tertiary'
                    : 'border-outline-variant/40 bg-surface-container-high text-secondary'
              }`}
              >
                {track.status}
              </span>
            </div>
            <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">{track.genre}</p>
          </div>
        </div>
        <span className="hidden shrink-0 rounded-full border border-tertiary/30 bg-tertiary-container/15 px-2.5 py-1 font-label-sm text-label-sm text-tertiary sm:inline-flex sm:items-center sm:gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
          Blind
        </span>
      </div>

      <div className="rounded-lg border border-outline-variant/20 bg-surface-container-lowest/70 px-3 py-2">
        <Waveform activeBars={Math.max(3, Math.round((track.progress / 50) * 24))} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 font-label-md text-label-md">
          <span className="text-on-surface-variant">Escuchas auditadas</span>
          <span className="tabular-nums text-on-surface">{track.progress} / 50</span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-surface-container-highest"
          role="progressbar"
          aria-label={`Exposición del track ${track.id}`}
          aria-valuemin={0}
          aria-valuemax={50}
          aria-valuenow={track.progress}
        >
          <div
            className={`h-full rounded-full ${isNew ? 'bg-tertiary' : 'bg-primary-container'}`}
            style={{ width: `${(track.progress / 50) * 100}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {isFinal ? 'Última escucha antes del voto final' : isNew ? 'Prioridad para primeros oyentes' : 'Identidad protegida durante la ronda'}
          </span>
          <button
            type="button"
            onClick={() => onOpen(track.id)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary-container px-5 py-2.5 font-label-lg text-label-lg text-on-primary-container transition hover:bg-primary active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isFinal ? 'how_to_vote' : 'hearing'}
            </span>
            {isFinal ? 'Voto final' : track.progress > 30 ? 'Auditar ahora' : 'Entrar en Blind Discovery'}
          </button>
        </div>
      </div>
    </article>
  );
}

function FeedPage() {
  const [selectedZone, setSelectedZone] = useState('Palermo');
  const navigate = useNavigate();
  const visibleTracks = useMemo(
    () => (selectedZone === 'all' ? demoTracks : demoTracks.filter((track) => track.zone === selectedZone)),
    [selectedZone],
  );

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 py-5 sm:px-6 sm:py-7 lg:gap-8 lg:px-8">
      <DemoNotice />

      <section className="grid gap-5 lg:grid-cols-12" aria-label="Resumen del feed">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-outline-variant/30 bg-surface-container/75 p-5 backdrop-blur-xl sm:p-6 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-tertiary/30 bg-tertiary-container/15 px-3 py-1 font-label-sm text-label-sm text-tertiary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
                RADIO COMUNITARIA · 18 tracks en turno
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">Feed de ejemplo</span>
            </div>
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface sm:font-headline-lg sm:text-headline-lg">
                Feed — Fair Exposure Queue
              </h1>
              <p className="mt-2 max-w-2xl font-body-md text-body-md text-on-surface-variant">
                Descubrimiento auditivo sin métricas de vanidad. Los tracks aparecen anónimos durante la evaluación.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline">Filtros zonales</span>
            <div className="flex flex-wrap gap-2">
              {zones.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  aria-pressed={selectedZone === zone.id}
                  onClick={() => setSelectedZone(zone.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 font-label-md text-label-md transition active:scale-[0.98] ${
                    selectedZone === zone.id
                      ? 'border-primary/50 bg-primary-container/20 text-primary'
                      : 'border-outline-variant/40 bg-surface-container-high/70 text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{zone.icon}</span>
                  {zone.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-primary/25 bg-surface-container-high/80 p-5 backdrop-blur-xl sm:p-6 lg:col-span-5">
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary-container/15 blur-2xl" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 font-label-sm text-label-sm text-primary">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">balance</span>
                PROTOCOLO DE NEUTRALIDAD · DEMO
              </p>
              <h2 className="mt-2 font-headline-md text-headline-md text-on-surface">
                Cola de exposición equitativa
              </h2>
            </div>
            <span className="shrink-0 rounded-lg border border-outline-variant/30 bg-surface-container-lowest/80 px-2.5 py-1 font-label-md text-label-md text-tertiary">
              18 / 50
            </span>
          </div>
          <p className="relative font-body-md text-body-md text-on-surface-variant">
            El diseño propone hasta 50 escuchas antes de una votación abierta. Esta cifra es ilustrativa: el sistema de cola todavía no está implementado.
          </p>
          <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/25 pt-3 font-label-sm text-label-sm">
            <span className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">shield</span>
              Identidad anónima en demo
            </span>
            <span className="text-on-surface-variant">Paso 18 de 50</span>
          </div>
        </aside>
      </section>

      <section className="space-y-5" aria-labelledby="queue-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Descubrimiento local</p>
            <h2 id="queue-heading" className="mt-1 font-headline-md text-headline-md text-on-surface">
              En vía de calificación
            </h2>
          </div>
          <span className="font-label-md text-label-md text-on-surface-variant">
            {visibleTracks.length} tracks · clips de 0:30 (demo)
          </span>
        </div>

        {visibleTracks.length > 0 ? (
          <div className="grid gap-4 xl:grid-cols-2">
            {visibleTracks.map((track) => (
              <QueueTrackCard
                key={track.id}
                track={track}
                onOpen={(id) => navigate(`/blind-discovery/${id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-outline-variant/30 bg-surface-container/70 p-6 text-on-surface-variant">
            No hay tracks de demostración en esta zona.
          </div>
        )}
      </section>

      <section className="flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl border border-tertiary/25 bg-surface-container-high/80 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-tertiary/40 bg-tertiary-container/20 text-tertiary">
            <span className="material-symbols-outlined text-[26px]" aria-hidden="true">casino</span>
          </span>
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Sesión de escucha ciega</h2>
            <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
              Recorrido de demostración por una muestra anónima y su formulario de evaluación.
            </p>
          </div>
        </div>
        <Link
          to="/blind-discovery/0492"
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary-container px-6 py-3 font-label-lg text-label-lg text-on-primary-container transition hover:bg-primary sm:w-auto"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">play_arrow</span>
          Abrir recorrido demo
        </Link>
      </section>
    </main>
  );
}

export default FeedPage;
