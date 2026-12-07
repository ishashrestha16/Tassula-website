
import { useEffect, useState } from 'react'
import AnimalCard from './AnimalCard'
import { getAnimals, type Animal } from './api'
import './App.css'

function App() {
  const [animals, setAnimals] = useState<Animal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [nextCursor, setNextCursor] = useState<string | undefined>(undefined)
  const [loadingMore, setLoadingMore] = useState(false)

  useEffect(() => {
    async function loadAnimals() {
      try {
        const data = await getAnimals()

        setAnimals(data.animals)
        setNextCursor(data.next)
      } catch {
        setError('Sorry, we could not load the animals.')
      } finally {
        setLoading(false)
      }
    }

    loadAnimals()
  }, [])

  async function loadMoreAnimals() {
    if (!nextCursor) return

    try {
      setLoadingMore(true)

      const data = await getAnimals(nextCursor)

      setAnimals((previousAnimals) => [
        ...previousAnimals,
        ...data.animals,
      ])

      setNextCursor(data.next)
    } catch {
      setError('Sorry, we could not load more animals.')
    } finally {
      setLoadingMore(false)
    }
  }

  const filteredAnimals = animals.filter((animal) => {
    const searchText = search.toLowerCase()
    const name = animal.name.toLowerCase()
    const type = (animal.species || animal.kind || '').toLowerCase()

    return name.includes(searchText) || type.includes(searchText)
  })

  return (
    <>
      <header>
        <h1>Animals looking for homes</h1>
      </header>

      <nav>
        <a href="../index.html">Home</a>
        <a href="../about.html">Adoption</a>
        <a href="./">Animals</a>
        <a href="../contact.html">About Us</a>
      </nav>

      <main>
        <p>Meet our lovely animals waiting for a new home.</p>

        <h2>Find your new companion</h2>

        <label htmlFor="animal-search">
          Search animals by name or type:
        </label>

        <input
          type="search"
          id="animal-search"
          placeholder="For example, cat or Pörrö"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {loading && <p>Loading animals...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>
            <p>Showing {filteredAnimals.length} animals</p>

            {filteredAnimals.length > 0 ? (
              <div className="animal-list">
                {filteredAnimals.map((animal) => (
                  <AnimalCard
                    key={animal.id ?? animal.name}
                    name={animal.name}
                    type={animal.species || animal.kind || 'Animal'}
                    description={animal.story || 'Waiting for a loving home.'}
                  />
                ))}
              </div>
            ) : (
              <p>No animals found. Try searching for another name or type.</p>
            )}
          </>
        )}

        {nextCursor && !loading && (
          <button
            onClick={loadMoreAnimals}
            disabled={loadingMore}
          >
            {loadingMore ? 'Loading...' : 'Next'}
          </button>
        )}
      </main>

      <footer>
        <p>Tassula ry - Helping animals find loving homes.</p>
      </footer>
    </>
  )
}

export default App
