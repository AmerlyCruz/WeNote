export function createEmptyEntry(fields) {
  return fields.reduce((entry, field) => {
    entry[field.name] = field.type === 'select' ? field.options[0] : '';
    return entry;
  }, {});
}

export function getEntryTitle(entry) {
  return entry.name || entry.title || entry.place || 'Entrada sin título';
}

export function getEntryDate(entry) {
  return entry.date || entry.createdAt || 'Sin fecha';
}

export function getEntryStatus(entry) {
  return entry.status || entry.priority || entry.watchPlace || 'Guardado';
}
