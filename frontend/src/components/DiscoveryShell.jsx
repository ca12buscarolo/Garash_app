import { Link, NavLink, Outlet } from 'react-router-dom';

const primaryLinks = [
  { to: '/feed', label: 'Feed', icon: 'queue_music', end: true },
  { to: '/blind-discovery/0492', label: 'Blind Discovery', icon: 'hearing' },
  { to: '/review-gate/0492', label: 'Review Gate', icon: 'rate_review' },
  { to: '/artist-profile', label: 'Perfil artista', icon: 'person' },
];

const managementLinks = [
  { to: '/management/reviews', label: 'Reseñas API', icon: 'rate_review', end: true },
  { to: '/management/tracks', label: 'Tracks API', icon: 'library_music', end: true },
];

function AppNavLink({ to, label, icon, end = false, compact = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => (
        `flex min-h-11 items-center gap-3 rounded-xl px-3 font-label-md text-label-md transition ${
          isActive
            ? 'bg-surface-container-high text-primary'
            : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
        } ${compact ? 'flex-col justify-center gap-1 px-2 py-2 text-[10px]' : ''}`
      )}
    >
      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

function DiscoveryShell() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-on-background">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-surface-container/90 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/feed" className="flex shrink-0 items-center gap-2.5" aria-label="Garash, ir al feed">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-container/20 text-primary">
              <span className="material-symbols-outlined" aria-hidden="true">graphic_eq</span>
            </span>
            <span className="font-headline-md text-headline-md font-extrabold tracking-tight text-on-surface">
              GARASH
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Navegación superior">
            {primaryLinks.map((link) => (
              <AppNavLink key={link.to} {...link} />
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-full bg-surface-container-high px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant sm:inline-flex sm:items-center sm:gap-2">
              <span className="h-2 w-2 rounded-full bg-tertiary" />
              Palermo, CABA · Demo
            </span>
            <Link
              to="/management/reviews"
              className="rounded-full bg-primary-container/20 px-3 py-2 font-label-md text-label-md text-primary transition hover:bg-primary-container/30"
            >
              Gestión
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1600px]">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 flex-col justify-between border-r border-white/[0.05] bg-surface-container-low/70 p-5 backdrop-blur-xl lg:flex">
          <div className="space-y-7">
            <div className="flex items-center gap-3 rounded-xl bg-surface-container/70 p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container/20 text-tertiary">
                <span className="material-symbols-outlined" aria-hidden="true">radar</span>
              </span>
              <div className="min-w-0">
                <p className="truncate font-headline-sm text-headline-sm text-on-surface">Nodo Palermo</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Perfil de demostración</p>
              </div>
            </div>

            <nav className="space-y-1.5" aria-label="Navegación principal">
              {primaryLinks.map((link) => (
                <AppNavLink key={link.to} {...link} />
              ))}
            </nav>

            <div>
              <p className="mb-2 px-3 font-label-sm text-label-sm uppercase tracking-wider text-outline">
                Gestión CRUD · API
              </p>
              <nav className="space-y-1.5" aria-label="Gestión de datos">
                {managementLinks.map((link) => (
                  <AppNavLink key={link.to} {...link} />
                ))}
              </nav>
            </div>
          </div>

          <p className="px-3 font-body-sm text-body-sm text-on-surface-variant">
            Las pantallas de descubrimiento usan datos de demostración.
          </p>
        </aside>

        <div className="min-w-0 flex-1 pb-24 lg:pb-0">
          <Outlet />
        </div>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-surface-container-lowest/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
        aria-label="Navegación móvil"
      >
        <div className="mx-auto grid max-w-xl grid-cols-4 gap-1">
          <AppNavLink to="/feed" label="Feed" icon="graphic_eq" end compact />
          <AppNavLink to="/blind-discovery/0492" label="Blind" icon="hearing" compact />
          <AppNavLink to="/management/reviews" label="Gestión" icon="rate_review" compact />
          <AppNavLink to="/artist-profile" label="Perfil" icon="person" compact />
        </div>
      </nav>
    </div>
  );
}

export default DiscoveryShell;
