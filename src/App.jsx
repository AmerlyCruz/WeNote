import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import HomePage from './pages/HomePage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import TimelinePage from './pages/TimelinePage.jsx';
import { categories } from './data/categories.js';
import { mockEntriesByPath } from './data/mockEntries.js';
import { navigationItems } from './data/navigation.js';
import { isSupabaseConfigured } from './services/supabase/client.js';
import {
  addEntry,
  deleteEntry,
  getEntries,
  toggleEntryFavorite,
  updateEntry,
} from './services/supabase/entries.js';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('wenote-theme') || 'light');
  const [entriesByPath, setEntriesByPath] = useState(() =>
    isSupabaseConfigured ? {} : mockEntriesByPath,
  );
  const [entryStatusByPath, setEntryStatusByPath] = useState({});

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('wenote-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  const setEntryStatus = (path, status) => {
    setEntryStatusByPath((current) => ({
      ...current,
      [path]: {
        loading: false,
        error: '',
        success: '',
        ...(current[path] || {}),
        ...status,
      },
    }));
  };

  const getFriendlyStatus = () => (
    isSupabaseConfigured
      ? 'Conecta WeNote para comenzar.'
      : 'Modo demo activo: usando datos temporales.'
  );

  const handleSupabaseError = (path) => {
    setEntriesByPath((current) => ({ ...current, [path]: [] }));
    setEntryStatus(path, {
      loading: false,
      error: '',
      success: getFriendlyStatus(),
    });
  };

  const loadEntries = async (path) => {
    if (!isSupabaseConfigured) {
      setEntryStatus(path, { loading: false, error: '', success: getFriendlyStatus() });
      return;
    }

    setEntryStatus(path, { loading: true, error: '', success: '' });

    try {
      const entries = await getEntries(path);
      setEntriesByPath((current) => ({ ...current, [path]: entries }));
      setEntryStatus(path, { loading: false });
    } catch {
      handleSupabaseError(path);
    }
  };

  const createEntry = async (path, entryData) => {
    if (!isSupabaseConfigured) {
      const newEntry = {
        ...entryData,
        id: crypto.randomUUID(),
        favorite: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setEntriesByPath((current) => ({
        ...current,
        [path]: [newEntry, ...(current[path] || [])],
      }));
      setEntryStatus(path, { loading: false, error: '', success: 'Guardado ✓' });
      return;
    }

    setEntryStatus(path, { loading: true, error: '', success: '' });

    try {
      const newEntry = await addEntry(path, entryData);
      setEntriesByPath((current) => ({
        ...current,
        [path]: [newEntry, ...(current[path] || [])],
      }));
      setEntryStatus(path, { loading: false, success: 'Guardado ✓' });
    } catch {
      handleSupabaseError(path);
    }
  };

  const editEntry = async (path, entryId, entryData) => {
    if (!isSupabaseConfigured) {
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).map((entry) =>
          entry.id === entryId ? { ...entry, ...entryData } : entry,
        ),
      }));
      setEntryStatus(path, { loading: false, error: '', success: 'Guardado ✓' });
      return;
    }

    setEntryStatus(path, { loading: true, error: '', success: '' });

    try {
      const savedEntry = await updateEntry(path, entryId, entryData);
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).map((entry) =>
          entry.id === entryId ? savedEntry : entry,
        ),
      }));
      setEntryStatus(path, { loading: false, success: 'Guardado ✓' });
    } catch {
      handleSupabaseError(path);
    }
  };

  const removeEntry = async (path, entryId) => {
    if (!isSupabaseConfigured) {
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).filter((entry) => entry.id !== entryId),
      }));
      setEntryStatus(path, { loading: false, error: '', success: 'Eliminado ✓' });
      return;
    }

    setEntryStatus(path, { loading: true, error: '', success: '' });

    try {
      await deleteEntry(entryId);
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).filter((entry) => entry.id !== entryId),
      }));
      setEntryStatus(path, { loading: false, success: 'Eliminado ✓' });
    } catch {
      handleSupabaseError(path);
    }
  };

  const toggleFavorite = async (path, entryId) => {
    const currentEntry = (entriesByPath[path] || []).find((entry) => entry.id === entryId);
    if (!currentEntry) return;

    if (!isSupabaseConfigured) {
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).map((entry) =>
          entry.id === entryId ? { ...entry, favorite: !entry.favorite } : entry,
        ),
      }));
      setEntryStatus(path, { loading: false, error: '', success: 'Favorito actualizado ✓' });
      return;
    }

    setEntryStatus(path, { loading: true, error: '', success: '' });

    try {
      const savedEntry = await toggleEntryFavorite(entryId, !currentEntry.favorite);
      setEntriesByPath((current) => ({
        ...current,
        [path]: (current[path] || []).map((entry) =>
          entry.id === entryId ? savedEntry : entry,
        ),
      }));
      setEntryStatus(path, { loading: false, success: 'Favorito actualizado ✓' });
    } catch {
      handleSupabaseError(path);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-blush-50 text-plum transition-colors duration-500 dark:bg-[#1e1724] dark:text-[#f8edf6]">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,216,235,0.92),transparent_32%),radial-gradient(circle_at_top_right,rgba(234,220,255,0.82),transparent_34%),linear-gradient(180deg,#fff8fc,#f8f3ff)] dark:bg-[radial-gradient(circle_at_top_left,rgba(121,68,103,0.44),transparent_30%),radial-gradient(circle_at_top_right,rgba(91,76,128,0.35),transparent_34%),linear-gradient(180deg,#1e1724,#2b2032)]" />

      <Header
        theme={theme}
        onThemeToggle={toggleTheme}
        onMenuClick={() => setIsSidebarOpen(true)}
      />

      <Sidebar
        items={navigationItems}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="mx-auto flex w-full max-w-[1500px] flex-col px-5 pb-10 pt-28 sm:px-8 lg:px-12">
        <Routes>
          <Route path="/" element={<HomePage categories={categories} />} />
          <Route
            path="/favoritos"
            element={<FavoritesPage entriesByPath={entriesByPath} useMockContent={!isSupabaseConfigured} />}
          />
          <Route path="/timeline" element={<TimelinePage useMockContent={!isSupabaseConfigured} />} />
          {categories.map((category) => (
            <Route
              key={category.id}
              path={`${category.path}/*`}
              element={
                <CategoryPage
                  category={category}
                  entriesByPath={entriesByPath}
                  entryStatusByPath={entryStatusByPath}
                  onLoadEntries={loadEntries}
                  onCreateEntry={createEntry}
                  onUpdateEntry={editEntry}
                  onDeleteEntry={removeEntry}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
          ))}
        </Routes>
      </main>
    </div>
  );
}
