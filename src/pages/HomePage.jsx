import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard.jsx';

export default function HomePage({ categories }) {
  return (
    <section className="rounded-[28px] border border-white/70 bg-white/56 px-4 pb-8 pt-8 shadow-soft backdrop-blur-2xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.06] sm:rounded-[34px] sm:px-8 sm:pb-10 lg:px-16">
      <div className="mb-10 text-center">
        <Link
          to="/"
          className="group relative inline-flex items-center justify-center text-6xl font-semibold leading-none text-blush-400 drop-shadow-sm transition hover:text-blush-500 sm:text-7xl"
          aria-label="Volver al inicio"
        >
          <span className="font-logo">WeNote</span>
          <span className="absolute -right-9 top-0 text-2xl transition-transform group-hover:rotate-12">
            *
          </span>
        </Link>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-plum/75 dark:text-white/68 sm:text-base">
          <span className="text-blush-400">♥</span>
          <span>Nuestro rincón para guardar cosas antes de olvidarlas</span>
          <span className="text-blush-400">♥</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>

      <footer className="mx-auto mt-9 flex max-w-xl flex-col items-center gap-3 text-center text-sm text-plum/75 dark:text-white/65 sm:text-base">
        <div className="flex w-full items-center gap-4">
          <span className="h-px flex-1 bg-blush-300/90" />
          <span className="text-blush-400">♥</span>
          <span className="h-px flex-1 bg-blush-300/90" />
        </div>
        <p>"Las mejores cosas de la vida no son cosas."</p>
      </footer>
    </section>
  );
}
