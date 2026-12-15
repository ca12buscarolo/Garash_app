import { Link, useParams } from 'react-router-dom';
import { demoTracks } from '../data/discovery-demo.js';
import DemoNotice from '../components/DemoNotice.jsx';

const spectrumBars = [75, 90, 60, 85, 55, 95, 70, 80, 45, 65, 40, 55];

function BlindDiscoveryPage() {
  const { trackId } = useParams();
  const track = demoTracks.find((item) => item.id === trackId) ?? demoTracks[0];

  return (
    <main className="mx-auto flex min-h-full w-full max-w-[1280px] items-center justify-center px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="w-full space-y-4">
        <DemoNotice />

        <section className="w-full rounded-3xl border border-outline-variant/30 bg-surface-container/80 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:space-y-7 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-tertiary/30 bg-surface-container-low/90 px-3.5 py-1.5 font-label-md text-label-md text-on-surface">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-tertiary" />
              </span>
              MODO CIEGO ACTIVO · Cero sesgo por popularidad
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-surface-container-high px-3.5 py-1.5 font-label-sm text-label-sm tracking-widest text-primary">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">lock</span>
              ANÓNIMO
            </span>
          </div>

          <div className="grid gap-6 py-5 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-0">
            <div className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-outline-variant/25 bg-surface-container-low/70 p-5 sm:p-6 lg:col-span-5">
              <div className="flex w-full items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span className="rounded-md bg-surface-container-high px-2.5 py-1 text-tertiary">RADAR #{track.id}</span>
                <span className="font-mono">30 s · demo</span>
              </div>
              <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-tertiary/25 motion-reduce:animate-none" />
                <div className="absolute inset-3 animate-[spin_26s_linear_infinite_reverse] rounded-full border border-dashed border-primary/35 motion-reduce:animate-none" />
                <div className="flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-full border border-outline-variant/50 bg-surface-container-high/90 shadow-[0_0_32px_rgba(0,177,202,0.18)]">
                  <span className="material-symbols-outlined text-[40px] text-primary" aria-hidden="true">hearing</span>
                  <span className="font-label-sm text-label-sm tracking-widest text-on-surface">ID SELLADA</span>
                </div>
              </div>

              <div className="w-full space-y-2.5">
                <div className="flex h-16 items-end justify-between gap-1.5 px-2" aria-hidden="true">
                  {spectrumBars.map((height, index) => (
                    <span
                      key={`${height}-${index}`}
                      className={`eq-bar flex-1 rounded-t-sm ${
                        index < 4 ? 'bg-tertiary' : index < 8 ? 'bg-primary' : 'bg-secondary'
                      }`}
                      style={{ height: `${height}%`, animationDelay: `${index * 55}ms` }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                  <span>SUB 32Hz</span>
                  <span>MID 1.2kHz</span>
                  <span>HIGH 16kHz</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface sm:font-headline-lg sm:text-headline-lg">
                    Muestra Ciega #{track.id}
                  </h1>
                  <span className="rounded-full border border-outline-variant/40 bg-surface-container-high px-3 py-1 font-label-md text-label-md text-secondary">
                    124 BPM · demo
                  </span>
                </div>
                <p className="flex items-center gap-1.5 font-body-md text-body-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-tertiary" aria-hidden="true">location_on</span>
                  {track.zone}, CABA · Nodo de demostración
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="rounded-full border border-outline-variant/40 bg-surface-container-low px-3 py-1 font-label-md text-label-md text-on-surface">
                    {track.genre}
                  </span>
                  <span className="rounded-full border border-outline-variant/40 bg-surface-container-low px-3 py-1 font-label-md text-label-md text-on-surface-variant">
                    Muestra anónima
                  </span>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-outline-variant/35 bg-surface-container-low/85 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">Reproducción de evaluación</span>
                  <span className="font-mono font-label-lg text-label-lg text-primary">0:26 / 0:30</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-container-highest">
                  <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-tertiary via-primary to-primary-container" />
                </div>
                <p className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">info</span>
                  En el producto final, la muestra debe escucharse completa antes de evaluar. Aquí no hay audio conectado.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled
                  aria-label="Audio no conectado"
                  title="Reproducción de audio pendiente"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/30 bg-surface-container-high/70 text-on-surface-variant opacity-60"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">volume_up</span>
                </button>
                <div className="flex items-center gap-3">
                  <button type="button" disabled aria-label="Retroceder 10 segundos" className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface-variant opacity-60">
                    <span className="material-symbols-outlined" aria-hidden="true">replay_10</span>
                  </button>
                  <button type="button" disabled aria-label="Reproducir audio" className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-container text-on-primary-container opacity-70 shadow-[0_0_24px_rgba(231,139,63,0.25)]">
                    <span className="material-symbols-outlined text-[30px]" aria-hidden="true">play_arrow</span>
                  </button>
                  <button type="button" disabled aria-label="Adelantar 10 segundos" className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface-variant opacity-60">
                    <span className="material-symbols-outlined" aria-hidden="true">forward_10</span>
                  </button>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-container-high/70 text-on-surface-variant opacity-60" title="Reportes estarán disponibles en el flujo real">
                  <span className="material-symbols-outlined" aria-hidden="true">flag</span>
                </span>
              </div>

              <Link
                to={`/review-gate/${track.id}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-container px-5 py-3 font-label-lg text-label-lg text-on-primary-container transition hover:bg-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">rate_review</span>
                Abrir evaluación de demostración
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default BlindDiscoveryPage;
