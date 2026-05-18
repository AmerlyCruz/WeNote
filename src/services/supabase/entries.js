import { supabase, isSupabaseConfigured } from './client.js';

function assertSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Faltan VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env');
  }
}

function splitEntryPath(path) {
  const [category, ...rest] = path.replace(/^\/+/, '').split('/').filter(Boolean);
  return {
    category,
    subcategory: rest.join('/') || null,
  };
}

function pickDescription(entryData) {
  return (
    entryData.description ||
    entryData.comment ||
    entryData.opinion ||
    entryData.experience ||
    entryData.story ||
    entryData.ingredients ||
    entryData.procedure ||
    ''
  );
}

function toEntryRow(path, entryData) {
  const { category, subcategory } = splitEntryPath(path);

  return {
    category,
    subcategory,
    title: entryData.name || entryData.title || 'Entrada sin título',
    description: pickDescription(entryData),
    date: entryData.date || null,
    location: entryData.location || entryData.place || null,
    image_url: entryData.image || entryData.image_url || null,
    status: entryData.status || entryData.priority || entryData.watchPlace || 'Guardado',
    favorite: Boolean(entryData.favorite),
    form_data: entryData,
  };
}

function fromEntryRow(row) {
  return {
    ...(row.form_data || {}),
    id: row.id,
    name: row.title,
    date: row.date || row.form_data?.date || '',
    location: row.location || row.form_data?.location || row.form_data?.place || '',
    image: row.image_url || row.form_data?.image || '',
    status: row.status || row.form_data?.status || '',
    favorite: Boolean(row.favorite),
    createdAt: row.created_at?.slice(0, 10),
  };
}

export async function getEntries(path) {
  assertSupabase();
  const { category, subcategory } = splitEntryPath(path);

  let query = supabase
    .from('entries')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });

  query = subcategory ? query.eq('subcategory', subcategory) : query.is('subcategory', null);

  const { data, error } = await query;
  if (error) throw error;

  return data.map(fromEntryRow);
}

export async function addEntry(path, entryData) {
  assertSupabase();
  const { data, error } = await supabase
    .from('entries')
    .insert(toEntryRow(path, entryData))
    .select()
    .single();

  if (error) throw error;
  return fromEntryRow(data);
}

export async function updateEntry(path, entryId, entryData) {
  assertSupabase();
  const { data, error } = await supabase
    .from('entries')
    .update(toEntryRow(path, entryData))
    .eq('id', entryId)
    .select()
    .single();

  if (error) throw error;
  return fromEntryRow(data);
}

export async function deleteEntry(entryId) {
  assertSupabase();
  const { error } = await supabase.from('entries').delete().eq('id', entryId);
  if (error) throw error;
}

export async function toggleEntryFavorite(entryId, favorite) {
  assertSupabase();
  const { data, error } = await supabase
    .from('entries')
    .update({ favorite })
    .eq('id', entryId)
    .select()
    .single();

  if (error) throw error;
  return fromEntryRow(data);
}
