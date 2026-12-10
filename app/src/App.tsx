import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AnimalList } from './AnimalList'; 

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