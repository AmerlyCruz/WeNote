import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { favoriteMockSections } from '../data/mockEntries.js';
import { getEntryDate, getEntryStatus, getEntryTitle } from '../utils/entries.js';

export default function FavoritesPage({ entriesByPath, useMockContent }) {
  const favoriteEntries = Object.values(entriesByPath)
    .flat()
    .filter((entry) => entry.favorite)
    .slice(0, 8);
  const showMockSections = useMockContent;
  const hasContent = favoriteEntries.length > 0 || showMockSections;

  return (
    <section className="min-h-[calc(100vh-9rem)] rounded-[28px] border border-white/70 bg-white/58 px-5 py-8 shadow-soft backdrop-blur-2xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.06] sm:rounded-[34px] sm:px-10 lg:px-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blush-500 shadow-card transition hover:-translate-y-0.5 hover:bg-blush-50 dark:border-blush-300/20 dark:bg-white/10 dark:text-blush-200"
      >
        <span aria-hidden="true">←</span>
        Inicio
      </Link>

      <header className="mb-8 text-center lg:text-left">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blush-400">
          Colección especial
        </p>
        <h1 className="text-5xl font-semibold leading-tight text-ink dark:text-white sm:text-6xl">
          Favoritos
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-plum/75 dark:text-white/68 lg:mx-0">
          Lugares, recetas, películas y recuerdos marcados para volver a ellos cuando haga falta sonreír.
        </p>
      </header>

      {showMockSections && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
          {favoriteMockSections.map((section, index) => (
            <motion.article
              key={section.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.32, ease: 'easeOut' }}
              className="rounded-[24px] border border-white/75 bg-white/76 p-5 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.075]"
            >
              <h2 className="text-lg font-semibold text-ink dark:text-white">{section.title}</h2>
              <div className="mt-4 space-y-2">
                {section.items.map((item) => (
                  <div key={item} className="rounded-2xl bg-blush-50/80 px-4 py-3 text-sm font-semibold text-plum/75 dark:bg-white/10 dark:text-white/70">
                    ⭐ {item}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {favoriteEntries.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {favoriteEntries.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.28, ease: 'easeOut' }}
              className="rounded-[24px] border border-blush-200/70 bg-blush-50/70 p-5 shadow-card dark:border-blush-300/20 dark:bg-white/[0.055]"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-white text-lg text-blush-400 shadow-card dark:bg-white/10">
                ⭐
              </div>
              <h3 className="text-lg font-semibold text-ink dark:text-white">{getEntryTitle(entry)}</h3>
              <p className="mt-1 text-sm text-plum/62 dark:text-white/55">{getEntryDate(entry)}</p>
              <span className="mt-4 inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-blush-500 dark:bg-white/10 dark:text-blush-200">
                {getEntryStatus(entry)}
              </span>
            </motion.article>
          ))}
        </div>
      )}

      {!hasContent && (
        <div className="rounded-[26px] border border-dashed border-blush-300/80 bg-white/55 p-8 text-center shadow-card dark:border-blush-300/20 dark:bg-white/[0.045]">
          <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-[24px] bg-blush-50 text-3xl text-blush-400 shadow-card dark:bg-white/10">
            ⭐
          </div>
          <h2 className="text-xl font-semibold text-ink dark:text-white">
            Aún no hay recuerdos aquí
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-plum/70 dark:text-white/60">
            Marca entradas como favoritas para construir esta colección.
          </p>
        </div>
      )}
    </section>
  );
}
