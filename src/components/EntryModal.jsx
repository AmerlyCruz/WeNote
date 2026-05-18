import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { createEmptyEntry } from '../utils/entries.js';

export default function EntryModal({ config, initialEntry, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState(() => createEmptyEntry(config.fields));

  useEffect(() => {
    if (isOpen) {
      setFormData(initialEntry || createEmptyEntry(config.fields));
    }
  }, [config, initialEntry, isOpen]);

  const updateField = (name, value) => {
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(formData);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/30 px-4 pb-4 pt-24 backdrop-blur-sm dark:bg-black/55 sm:items-center sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-white/75 bg-white/92 p-5 shadow-soft backdrop-blur-2xl dark:border-white/10 dark:bg-[#2d2136]/95 sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blush-400">
                  {initialEntry ? 'Editar entrada' : 'Nueva entrada'}
                </p>
                <h2 className="mt-1 text-3xl font-semibold text-ink dark:text-white">
                  {config.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-blush-200 bg-blush-50 text-blush-500 transition hover:-translate-y-0.5 hover:shadow-card dark:border-white/10 dark:bg-white/10 dark:text-blush-200"
                aria-label="Cerrar formulario"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {config.fields.map((field) => (
                <FieldControl
                  key={field.name}
                  field={field}
                  value={formData[field.name] || ''}
                  onChange={(value) => updateField(field.name, value)}
                />
              ))}
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-blush-200 bg-white/70 px-5 py-3 text-sm font-semibold text-plum/72 transition hover:bg-blush-50 dark:border-white/10 dark:bg-white/10 dark:text-white/70"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-full bg-blush-400 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blush-500"
              >
                Guardar
              </button>
            </div>
          </motion.form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function FieldControl({ field, value, onChange }) {
  const baseClass = 'mt-2 w-full rounded-2xl border border-blush-200/80 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition focus:border-blush-400 focus:ring-2 focus:ring-blush-200 dark:border-white/10 dark:bg-white/10 dark:text-white dark:focus:border-blush-300';
  const wrapperClass = field.type === 'textarea' ? 'sm:col-span-2' : '';

  return (
    <label className={`block text-sm font-semibold text-plum/78 dark:text-white/70 ${wrapperClass}`}>
      {field.label}
      {field.type === 'textarea' ? (
        <textarea
          className={`${baseClass} min-h-28 resize-y`}
          value={value}
          required={field.required}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : field.type === 'select' ? (
        <select
          className={baseClass}
          value={value}
          required={field.required}
          onChange={(event) => onChange(event.target.value)}
        >
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          className={baseClass}
          type={field.type}
          value={value}
          required={field.required}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}
