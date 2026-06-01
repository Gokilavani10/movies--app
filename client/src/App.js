import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/movies')
      .then(res => res.json())
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(err => {
        console.log('API Error:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h1>Loading movies...</h1>;

  return (
    <div className="App">
      <h1>Movie List ({movies.length})</h1>
      {movies.map(movie => (
        <div key={movie.id} style={{marginBottom: '30px'}}>
          <h2>{movie.title}</h2>
          <p><strong>Tagline:</strong> {movie.tagline}</p>
          <p><strong>Rating:</strong> {movie.vote_average}/10</p>
          <p><strong>Runtime:</strong> {movie.runtime} mins</p>
          <p><strong>Release:</strong> {movie.release_date}</p>
          <p>{movie.overview}</p>
        </div>
      ))}
    </div>
  );
}

export default App;