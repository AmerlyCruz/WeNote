import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import IconButton from './IconButton.jsx';

const profileItems = ['Perfil', 'Favoritos', 'Estadísticas', 'Configuración'];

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
              className={`absolute right-0 top-14 w-52 origin-top-right rounded-3xl border border-blush-200/80 bg-white/90 p-2 shadow-soft backdrop-blur-2xl transition duration-200 dark:border-white/10 dark:bg-[#2d2136]/95 ${
                isProfileOpen
                  ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                  : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
              }`}
            >
              {profileItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-plum/78 transition hover:bg-blush-100 hover:text-blush-500 dark:text-white/72 dark:hover:bg-white/10 dark:hover:text-blush-200"
                >
                  {item}
                </button>
              ))}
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
