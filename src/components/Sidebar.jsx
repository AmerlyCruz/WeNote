import { NavLink } from 'react-router-dom';

export default function Sidebar({ items, isOpen, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-ink/25 backdrop-blur-sm transition-opacity duration-300 dark:bg-black/45 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-[min(84vw,330px)] border-r border-white/70 bg-white/82 px-6 py-6 shadow-soft backdrop-blur-2xl transition-transform duration-300 dark:border-white/10 dark:bg-[#261d30]/90 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Navegación principal"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-logo text-4xl text-blush-400">WeNote</span>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-blush-200 bg-white/80 text-blush-400 transition hover:-translate-y-0.5 hover:shadow-card dark:border-white/10 dark:bg-white/10"
            aria-label="Cerrar menú"
            title="Cerrar menú"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:bg-blush-100 hover:text-blush-500 hover:shadow-card dark:hover:bg-white/10 dark:hover:text-blush-200 ${
                      isActive
                        ? 'bg-blush-100 text-blush-500 shadow-card dark:bg-white/12 dark:text-blush-200'
                        : 'text-plum/80 dark:text-white/75'
                    }`
                  }
                >
                  <span>{item.title}</span>
                  <span aria-hidden="true" className="text-blush-300">
                    →
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
