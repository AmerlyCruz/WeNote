import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import IconButton from './IconButton.jsx';

const profileStats = [
  { label: 'Inversión en nosotros', value: '$12,450', icon: '❤️' },
  { label: 'Experiencias compartidas', value: '38', icon: '✈' },
  { label: 'Tiempo elegido juntos', value: '126 h', icon: '🎬' },
  { label: 'Lugares descubiertos', value: '17', icon: '🍜' },
  { label: 'Favoritos', value: '24', icon: '⭐', path: '/favoritos' },
  { label: 'Logros', value: '9', icon: '🏆', path: '/logros' },
  { label: 'Objetivos', value: '6', icon: '📈' },
  { label: 'Timeline', value: '12', icon: '💌', path: '/timeline' },
];

export default function Header({ theme, onThemeToggle, onMenuClick }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const closeDropdown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', closeDropdown);
    return () => document.removeEventListener('mousedown', closeDropdown);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-40 w-full px-5 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[28px] border border-blush-300 bg-blush-200 px-4 py-3 shadow-soft backdrop-blur-2xl transition-colors duration-500 dark:border-blush-300/25 dark:bg-[#63334f] sm:px-6">
        <IconButton
          label="Abrir menú"
          onClick={onMenuClick}
          className="border-blush-400 !bg-blush-400 !text-white hover:!bg-blush-400 dark:border-blush-400 dark:!bg-blush-400 dark:!text-white dark:hover:!bg-blush-400"
        >
          <MenuIcon />
        </IconButton>

        <Link
          to="/"
          className="justify-self-center text-4xl font-semibold leading-none text-blush-400 transition hover:text-blush-500 sm:text-5xl"
          aria-label="WeNote, volver al inicio"
        >
          <span className="font-logo">WeNote</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <IconButton label={theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'} onClick={onThemeToggle}>
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </IconButton>

          <div className="relative" ref={dropdownRef}>
            <IconButton
              label="Abrir perfil"
              onClick={() => setIsProfileOpen((current) => !current)}
            >
              <ProfileIcon />
            </IconButton>

            <div
              className={`absolute right-0 top-14 w-[min(88vw,390px)] origin-top-right rounded-[28px] border border-blush-200/80 bg-white/92 p-4 shadow-soft backdrop-blur-2xl transition duration-200 dark:border-white/10 dark:bg-[#2d2136]/95 ${
                isProfileOpen
                  ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                  : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
              }`}
            >
              <div className="mb-4 rounded-3xl bg-blush-50/85 p-4 dark:bg-white/10">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blush-400">
                  Nuestro resumen
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-ink dark:text-white">
                  Perfil compartido
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {profileStats.map((item) => {
                  const content = (
                    <>
                      <span className="text-lg" aria-hidden="true">{item.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink dark:text-white">
                          {item.label}
                        </span>
                        <span className="text-xs font-semibold text-blush-500 dark:text-blush-200">
                          {item.value}
                        </span>
                      </span>
                    </>
                  );

                  const className = 'flex items-center gap-3 rounded-2xl bg-white/75 px-3 py-3 text-left shadow-card transition hover:-translate-y-0.5 hover:bg-blush-50 dark:bg-white/8 dark:hover:bg-white/12';

                  return item.path ? (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => setIsProfileOpen(false)}
                      className={className}
                    >
                      {content}
                    </Link>
                  ) : (
                    <button key={item.label} type="button" className={className}>
                      {content}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.2 15.5A8.4 8.4 0 0 1 8.5 3.8a8.7 8.7 0 1 0 11.7 11.7Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2.8v2M12 19.2v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.8 12h2M19.2 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 12.2a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.4 20.1c.7-3 3.1-5 6.6-5s5.9 2 6.6 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
