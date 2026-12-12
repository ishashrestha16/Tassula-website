import { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AnimalCard } from './AnimalCard';
import { getAnimals, type Animal } from './api';

function AnimalList() {
  const [search, setSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  // The E6 TanStack Query hook
  const { data, isPending, isError, error, failureCount, refetch, isFetching } = useQuery({
    queryKey: ['animals', page],
    queryFn: () => getAnimals(page),
  });

  // 1. Loading State (with retry message)
  if (isPending) {
    return (
      <p role="status">
        {failureCount > 0 ? `Busy. Trying again (${failureCount}/3)...` : 'Loading...'}
      </p>
    );
  }

  // 2. Error State (with "Try again" button)
  if (isError) {
    return (
      <div role="alert">
        <p>Couldn't load the animals. ({error.message})</p>
        <button onClick={() => refetch()}>Try again</button>
      </div>
    );
  }

  // 3 & 4. Empty and Data States
  const animals = data?.items.filter((a: Animal) => !a.adopted) || [];
  
  const filtered = animals.filter((a: Animal) => {
    const term = search.toLowerCase();
    return (a.name?.toLowerCase().includes(term) || 
            a.species?.toLowerCase().includes(term) || 
            a.kind?.toLowerCase().includes(term));
  });

  return (
    <section aria-label="Available animals">
      <input 
        type="search" 
        placeholder="Search animals..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search animals by name or type"
        style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%', maxWidth: '300px' }}
      />
      <p aria-live="polite">Showing {filtered.length} of {animals.length} animals.</p>
      
      {filtered.length === 0 ? (
        <p>No animals match your search.</p>
      ) : (
        <div className="animal-grid" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
          {filtered.map((animal: Animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}

      {/* Pagination button to ensure all items are reachable */}
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button 
          onClick={() => setPage(p => p + 1)} 
          disabled={isFetching || !data?.next}
          style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}
        >
          {isFetching ? 'Loading...' : 'Load more animals'}
        </button>
      </div>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <div style={{ padding: '1rem' }}>
        <nav style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
          <Link to="/animals">Animals</Link>
        </nav>

        <Routes>
          <Route path="/" element={<h2>Welcome to the Tassula ry React App</h2>} />
          <Route path="/animals" element={<AnimalList />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;