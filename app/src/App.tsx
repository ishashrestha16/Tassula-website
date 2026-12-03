import './App.css'

function App() {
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
          placeholder="For example, cat or Julie"
        />

        <p>Our animals will appear here soon!</p>
      </main>

      <footer>
        <p>Tassula ry - Helping animals find loving homes.</p>
      </footer>
    </>
  )
}

export default App