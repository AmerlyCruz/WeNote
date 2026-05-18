export default function IconButton({ label, children, className = '', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid h-12 w-12 place-items-center rounded-full border border-white/75 bg-white/80 text-blush-400 shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-blush-300 dark:border-white/10 dark:bg-white/10 dark:text-blush-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
