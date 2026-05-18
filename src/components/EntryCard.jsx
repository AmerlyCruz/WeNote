import { motion } from 'framer-motion';
import { getEntryDate, getEntryStatus, getEntryTitle } from '../utils/entries.js';

export default function EntryCard({ entry, index, onEdit, onDelete, onToggleFavorite }) {
  const title = getEntryTitle(entry);
  const date = getEntryDate(entry);
  const status = getEntryStatus(entry);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ delay: index * 0.035, duration: 0.28, ease: 'easeOut' }}
      className="overflow-hidden rounded-[24px] border border-white/75 bg-white/80 shadow-card backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-white/[0.075]"
    >
      <div className="relative h-36 bg-blush-100 dark:bg-white/10">
        {entry.image ? (
          <img src={entry.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl text-blush-300">♡</div>
        )}
        <button
          type="button"
          onClick={onToggleFavorite}
          className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/86 text-lg shadow-card transition hover:scale-105 ${
            entry.favorite ? 'text-[#f0a94f]' : 'text-blush-300'
          } dark:border-white/10 dark:bg-[#2d2136]/90`}
          aria-label="Marcar favorito"
        >
          ★
        </button>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-ink dark:text-white">{title}</h3>
            <p className="mt-1 text-sm text-plum/62 dark:text-white/55">{date}</p>
          </div>
          <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold text-blush-500 dark:bg-white/10 dark:text-blush-200">
            {status}
          </span>
        </div>

        <EntrySummary entry={entry} />

        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-full border border-blush-200 bg-white/80 px-3 py-2 text-sm font-semibold text-blush-500 transition hover:bg-blush-50 dark:border-white/10 dark:bg-white/10 dark:text-blush-200"
          >
            ✏ Editar
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-full border border-blush-200 bg-white/80 px-3 py-2 text-sm font-semibold text-plum/62 transition hover:bg-blush-50 hover:text-blush-500 dark:border-white/10 dark:bg-white/10 dark:text-white/62"
          >
            🗑 Eliminar
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function EntrySummary({ entry }) {
  const summary = entry.comment || entry.opinion || entry.description || entry.story || entry.ingredients || entry.location || entry.place || entry.platform || entry.link;

  if (!summary) return null;

  return (
    <p className="line-clamp-3 text-sm leading-6 text-plum/70 dark:text-white/62">
      {summary}
    </p>
  );
}
