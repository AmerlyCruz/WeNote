import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SubcategoryIcon from './SubcategoryIcon.jsx';

export default function SubcategoryCard({ item, to, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.055, duration: 0.35, ease: 'easeOut' }}
    >
      <Link
        to={to}
        className="group flex min-h-[230px] flex-col items-center justify-center rounded-[24px] border border-white/75 bg-white/76 px-6 py-7 text-center shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-blush-300 dark:border-white/10 dark:bg-white/[0.075]"
      >
        <div className="mb-4 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
          <SubcategoryIcon type={item.icon} />
        </div>
        <h2 className="text-xl font-semibold text-ink dark:text-white sm:text-2xl">
          {item.title}
        </h2>
        <p className="mt-2 max-w-[250px] text-sm leading-6 text-plum/74 dark:text-white/62">
          {item.description || 'Espacio preparado para contenido futuro'}
        </p>
        <span className="mt-4 grid h-10 w-10 place-items-center rounded-full border border-blush-200 bg-blush-50 text-blush-400 transition duration-300 group-hover:bg-blush-400 group-hover:text-white group-hover:shadow-glow dark:border-blush-300/30 dark:bg-white/5">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h13M13 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </Link>
    </motion.div>
  );
}
