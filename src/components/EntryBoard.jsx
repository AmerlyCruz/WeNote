import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import EntryCard from './EntryCard.jsx';
import EntryModal from './EntryModal.jsx';

export default function EntryBoard({ title, config, entries, status, onCreate, onUpdate, onDelete, onToggleFavorite }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  const openCreateModal = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const openEditModal = (entry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEntry(null);
  };

  const saveEntry = (formData) => {
    if (editingEntry) {
      onUpdate(editingEntry.id, formData);
    } else {
      onCreate(formData);
    }

    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[26px] border border-blush-200/80 bg-blush-50/55 p-5 shadow-card dark:border-blush-300/20 dark:bg-white/[0.045] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blush-400">
            Contenido
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-ink dark:text-white">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          disabled={status.loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blush-400 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blush-500"
        >
          <span aria-hidden="true">+</span>
          {config.actionLabel}
        </button>
      </div>

      {(status.loading || status.error || status.success) && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold shadow-card ${
            status.error
              ? 'border-red-200 bg-red-50 text-red-500 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200'
              : status.success
                ? 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-200'
                : 'border-blush-200 bg-blush-50 text-blush-500 dark:border-blush-300/20 dark:bg-white/10 dark:text-blush-200'
          }`}
        >
          {status.loading ? 'Guardando y sincronizando con Supabase...' : status.error || status.success}
        </div>
      )}

      {entries.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {entries.map((entry, index) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                index={index}
                onEdit={() => openEditModal(entry)}
                onDelete={() => onDelete(entry.id)}
                onToggleFavorite={() => onToggleFavorite(entry.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="rounded-[26px] border border-dashed border-blush-300/80 bg-white/55 p-8 text-center shadow-card dark:border-blush-300/20 dark:bg-white/[0.045]"
        >
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-blush-50 text-blush-400 shadow-card dark:bg-white/10">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-ink dark:text-white">
            Aún no hay entradas
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-plum/70 dark:text-white/60">
            Crea la primera tarjeta para empezar a llenar este rincón. Por ahora se guarda solo en memoria local de la sesión.
          </p>
        </motion.div>
      )}

      <EntryModal
        config={config}
        initialEntry={editingEntry}
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveEntry}
      />
    </div>
  );
}
