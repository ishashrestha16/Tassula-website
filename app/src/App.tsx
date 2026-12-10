import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AnimalCard, type Animal } from './AnimalCard';

const API_BASE = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER = 5;
const LIMIT = 6;

// We put the List component right here in App.tsx
function AnimalList() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    async function fetchAnimals() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_BASE}/items?customer=${CUSTOMER}&limit=${LIMIT}`);
        
        if (!res.ok) throw new Error(`Error ${res.status}`);
        
        const data = await res.json();
        const available = (data.items || []).filter((a: Animal) => !a.adopted);
        setAnimals(available);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError("An unknown error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchAnimals();
  }, []);

  if (loading) return <p role="status">Loading animals...</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  const filtered = animals.filter(a => {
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
          {filtered.map(animal => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </section>
  );
}

function App() {
  return (
    <BrowserRouter basename="/Tassula-website/listing">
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
    </BrowserRouter>
  );
}

export default App;