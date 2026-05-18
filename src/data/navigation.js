import { categories } from './categories.js';

export const navigationItems = [
  {
    id: 'inicio',
    title: 'Inicio',
    path: '/',
  },
  ...categories.map(({ id, title, path }) => ({ id, title, path })),
];
