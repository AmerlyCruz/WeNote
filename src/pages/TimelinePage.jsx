import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { timelineMockItems } from '../data/mockEntries.js';

export default function TimelinePage({ useMockContent }) {
  const items = useMockContent ? timelineMockItems : [];

  return (
    <section className="min-h-[calc(100vh-9rem)] rounded-[28px] border border-white/70 bg-white/58 px-5 py-8 shadow-soft backdrop-blur-2xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.06] sm:rounded-[34px] sm:px-10 lg:px-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blush-500 shadow-card transition hover:-translate-y-0.5 hover:bg-blush-50 dark:border-blush-300/20 dark:bg-white/10 dark:text-blush-200"
      >
        <span aria-hidden="true">←</span>
        Inicio
      </Link>

      <header className="mb-10 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blush-400">
          Línea de tiempo
        </p>
        <h1 className="text-5xl font-semibold leading-tight text-ink dark:text-white sm:text-6xl">
          Timeline
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-plum/75 dark:text-white/68">
          Momentos importantes organizados como pequeñas postales del camino.
        </p>
      </header>

      {items.length > 0 ? (
        <div className="mx-auto max-w-3xl">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.34, ease: 'easeOut' }}
              className="relative border-l-2 border-blush-200 pb-8 pl-8 last:pb-0 dark:border-blush-300/25"
            >
              <span className="absolute -left-[15px] top-0 grid h-7 w-7 place-items-center rounded-full bg-blush-400 text-xs text-white shadow-glow">
                ♥
              </span>
              <div className="rounded-[24px] border border-white/75 bg-white/78 p-5 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.075]">
                <p className="text-sm font-semibold text-blush-500 dark:text-blush-200">{item.date}</p>
                <h2 className="mt-1 text-2xl font-semibold text-ink dark:text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-plum/70 dark:text-white/62">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="rounded-[26px] border border-dashed border-blush-300/80 bg-white/55 p-8 text-center shadow-card dark:border-blush-300/20 dark:bg-white/[0.045]">
          <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-[24px] bg-blush-50 text-3xl text-blush-400 shadow-card dark:bg-white/10">
            💌
          </div>
          <h2 className="text-xl font-semibold text-ink dark:text-white">
            Aún no hay recuerdos aquí
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-plum/70 dark:text-white/60">
            Conecta WeNote para comenzar a construir una línea de tiempo real.
          </p>
        </div>
      )}
    </section>
  );
}
