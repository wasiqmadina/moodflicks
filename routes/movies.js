const express = require('express');
const router = express.Router();
const axios = require('axios');
const moodMap = require('../utils/moodMap');

router.get('/', (req, res) => {
  res.render('index', { title: 'MoodFlicks' });
});

router.post('/search', async (req, res) => {
  const mood = req.body.mood;
  const keywords = moodMap[mood];

  if (!keywords) {
    return res.redirect('/movies');
  }

  const keyword = keywords[Math.floor(Math.random() * keywords.length)];

  try {
    const response = await axios.get('http://www.omdbapi.com/', {
      params: {
        s: keyword,
        type: 'movie',
        apikey: process.env.OMDB_KEY
      }
    });

    const movies = response.data.Search || [];
    res.render('results', { movies, mood, title: 'Results' });
  } catch (err) {
    console.error('OMDB error:', err.message);
    res.render('results', { movies: [], mood, title: 'Results' });
  }
});

module.exports = router;