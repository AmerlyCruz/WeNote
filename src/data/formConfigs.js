const commonDateField = { name: 'date', label: 'Fecha', type: 'date' };

export const formConfigs = {
  viajes: {
    actionLabel: 'Añadir destino',
    title: 'Destino',
    fields: [
      { name: 'name', label: 'Nombre lugar', type: 'text', required: true },
      { name: 'location', label: 'Ubicación', type: 'text' },
      commonDateField,
      { name: 'comment', label: 'Comentario', type: 'textarea' },
      { name: 'image', label: 'Imagen opcional', type: 'url' },
      {
        name: 'status',
        label: 'Estado',
        type: 'select',
        options: ['Pendiente', 'Visitado'],
      },
    ],
  },
  restaurantes: {
    actionLabel: 'Añadir restaurante',
    title: 'Restaurante',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'location', label: 'Ubicación', type: 'text' },
      commonDateField,
      { name: 'foodType', label: 'Tipo comida', type: 'text' },
      { name: 'opinion', label: 'Opinión', type: 'textarea' },
      { name: 'experience', label: 'Experiencia', type: 'textarea' },
      {
        name: 'status',
        label: 'Estado',
        type: 'select',
        options: ['Pendiente', 'Probado', 'Favorito'],
      },
    ],
  },
  antojos: {
    actionLabel: 'Añadir antojo',
    title: 'Antojo',
    fields: [
      { name: 'name', label: 'Antojo', type: 'text', required: true },
      { name: 'place', label: 'Lugar', type: 'text' },
      {
        name: 'priority',
        label: 'Prioridad',
        type: 'select',
        options: ['Baja', 'Media', 'Alta'],
      },
      commonDateField,
    ],
  },
  wishlist: {
    actionLabel: 'Añadir deseo',
    title: 'Wishlist',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'link', label: 'Link', type: 'url' },
      { name: 'price', label: 'Precio aproximado', type: 'text' },
      {
        name: 'priority',
        label: 'Prioridad',
        type: 'select',
        options: ['Baja', 'Media', 'Alta'],
      },
    ],
  },
  peliculas: {
    actionLabel: 'Añadir película',
    title: 'Película',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      {
        name: 'watchPlace',
        label: 'Cine o casa',
        type: 'select',
        options: ['Cine', 'Casa'],
      },
      commonDateField,
      { name: 'opinion', label: 'Opinión', type: 'textarea' },
    ],
  },
  series: {
    actionLabel: 'Añadir serie',
    title: 'Serie',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'platform', label: 'Plataforma', type: 'text' },
      { name: 'season', label: 'Temporada', type: 'text' },
      { name: 'episodes', label: 'Episodios vistos', type: 'number' },
    ],
  },
  recetas: {
    actionLabel: 'Añadir receta',
    title: 'Receta',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'ingredients', label: 'Ingredientes', type: 'textarea' },
      { name: 'procedure', label: 'Procedimiento', type: 'textarea' },
      { name: 'image', label: 'Imagen', type: 'url' },
      { name: 'prepTime', label: 'Tiempo preparación', type: 'text' },
    ],
  },
  logros: {
    actionLabel: 'Añadir logro',
    title: 'Logro',
    fields: [
      { name: 'name', label: 'Título', type: 'text', required: true },
      commonDateField,
      { name: 'description', label: 'Descripción', type: 'textarea' },
    ],
  },
  anecdotas: {
    actionLabel: 'Añadir anécdota',
    title: 'Anécdota',
    fields: [
      { name: 'name', label: 'Título', type: 'text', required: true },
      { name: 'story', label: 'Historia', type: 'textarea' },
      { name: 'image', label: 'Fotos', type: 'url' },
      commonDateField,
    ],
  },
};

export function getFormConfig(categoryId, nodeId) {
  if (categoryId === 'peliculas-series') {
    return formConfigs[nodeId] || formConfigs.peliculas;
  }

  return formConfigs[categoryId] || formConfigs.viajes;
}
