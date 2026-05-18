import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import CategoryIllustration from '../components/CategoryIllustration.jsx';
import EntryBoard from '../components/EntryBoard.jsx';
import SubcategoryCard from '../components/SubcategoryCard.jsx';
import SubcategoryIcon from '../components/SubcategoryIcon.jsx';
import { getFormConfig } from '../data/formConfigs.js';
import { getBreadcrumbs, getNodeBySegments } from '../utils/categoryTree.js';

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function CategoryPage({
  category,
  entriesByPath,
  entryStatusByPath,
  onLoadEntries,
  onCreateEntry,
  onUpdateEntry,
  onDeleteEntry,
  onToggleFavorite,
}) {
  const params = useParams();
  const segments = (params['*'] || '').split('/').filter(Boolean);
  const currentNode = getNodeBySegments(category, segments);

  if (!currentNode) {
    return <Navigate to={category.path} replace />;
  }

  const breadcrumbs = getBreadcrumbs(category, segments);
  const children = currentNode.children || [];
  const hasChildren = children.length > 0;
  const currentPath = breadcrumbs[breadcrumbs.length - 1].path;
  const parentPath = breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2].path : '/';
  const formConfig = getFormConfig(category.id, currentNode.id);
  const currentEntries = entriesByPath[currentPath] || [];
  const entryStatus = entryStatusByPath[currentPath] || {};

  useEffect(() => {
    if (!hasChildren) {
      onLoadEntries(currentPath);
    }
  }, [currentPath, hasChildren]);

  return (
    <section className="min-h-[calc(100vh-9rem)] rounded-[28px] border border-white/70 bg-white/58 px-5 py-8 shadow-soft backdrop-blur-2xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.06] sm:rounded-[34px] sm:px-10 lg:px-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to={parentPath}
          className="inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/70 px-4 py-2 text-sm font-semibold text-blush-500 shadow-card transition hover:-translate-y-0.5 hover:bg-blush-50 dark:border-blush-300/20 dark:bg-white/10 dark:text-blush-200"
        >
          <span aria-hidden="true">←</span>
          {breadcrumbs.length > 1 ? 'Volver' : 'Inicio'}
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-plum/58 dark:text-white/48" aria-label="Ruta actual">
          <Link to="/" className="transition hover:text-blush-500 dark:hover:text-blush-200">
            Inicio
          </Link>
          {breadcrumbs.map((item) => (
            <span key={item.path} className="flex items-center gap-2">
              <span className="text-blush-300">/</span>
              <Link to={item.path} className="transition hover:text-blush-500 dark:hover:text-blush-200">
                {item.title}
              </Link>
            </span>
          ))}
        </nav>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPath}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <header className="mb-8 grid items-center gap-7 lg:grid-cols-[auto_1fr]">
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-[28px] bg-blush-50/80 shadow-card dark:bg-white/8 lg:mx-0">
              {segments.length === 0 ? (
                <CategoryIllustration type={category.icon} />
              ) : (
                <SubcategoryIcon type={currentNode.icon} />
              )}
            </div>
            <div className="text-center lg:text-left">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blush-400">
                {hasChildren ? 'Elige una sección' : 'Contenido editable'}
              </p>
              <h1 className="text-5xl font-semibold leading-tight text-ink dark:text-white sm:text-6xl">
                {currentNode.title}
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-plum/75 dark:text-white/68 lg:mx-0 sm:text-lg">
                {currentNode.description || currentNode.placeholder || category.placeholder}
              </p>
            </div>
          </header>

          {hasChildren ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {children.map((child, index) => (
                <SubcategoryCard
                  key={child.id}
                  item={child}
                  index={index}
                  to={`${currentPath}/${child.id}`}
                />
              ))}
            </div>
          ) : (
            <EntryBoard
              title={currentNode.title}
              config={formConfig}
              entries={currentEntries}
              status={entryStatus}
              onCreate={(entryData) => onCreateEntry(currentPath, entryData)}
              onUpdate={(entryId, entryData) => onUpdateEntry(currentPath, entryId, entryData)}
              onDelete={(entryId) => onDeleteEntry(currentPath, entryId)}
              onToggleFavorite={(entryId) => onToggleFavorite(currentPath, entryId)}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
