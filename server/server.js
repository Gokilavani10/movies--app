const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());

const moviesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'movies_metadata.json')));

app.get('/api/movies', (req, res) => {
  res.json(moviesData);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = moviesData.find(m => m.id == req.params.id);
  movie? res.json(movie) : res.status(404).json({ error: 'Movie not found' });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
  console.log(`Loaded ${moviesData.length} movies`);
});