import CategoryIllustration from './CategoryIllustration.jsx';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category, index }) {
  return (
    <Link
      to={category.path}
      id={category.id}
      className="group flex min-h-[270px] cursor-pointer flex-col items-center justify-center rounded-[24px] border border-white/75 bg-white/74 px-6 py-7 text-center shadow-card backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:scale-[1.015] hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-blush-300 dark:border-white/10 dark:bg-white/[0.075] sm:min-h-[295px]"
      style={{ animation: `floatIn 0.62s ease ${index * 70}ms both` }}
      aria-label={category.title}
    >
      <div className="mb-5 transition duration-500 group-hover:-translate-y-1 group-hover:scale-105">
        <CategoryIllustration type={category.icon} />
      </div>
      <h2 className="text-xl font-semibold text-ink transition-colors dark:text-white sm:text-2xl">
        {category.title}
      </h2>
      <p className="mt-2 min-h-[48px] max-w-[245px] text-sm leading-6 text-plum/78 dark:text-white/64">
        {category.description}
      </p>
      <span className="mt-4 grid h-10 w-10 place-items-center rounded-full border border-blush-200 bg-blush-50 text-blush-400 transition duration-300 group-hover:bg-blush-400 group-hover:text-white group-hover:shadow-glow dark:border-blush-300/30 dark:bg-white/5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h13M13 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
