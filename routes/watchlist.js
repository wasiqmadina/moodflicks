const express = require('express');
const router = express.Router();
const WatchlistEntry = require('../models/WatchlistEntry');

router.get('/', async (req, res) => {
  try {
    const entries = await WatchlistEntry.find().sort({ addedAt: -1 });
    res.render('watchlist', { entries, title: 'My Watchlist' });
  } catch (err) {
    console.error('Watchlist error:', err.message);
    res.redirect('/movies');
  }
});

router.post('/add', async (req, res) => {
  const { imdbID, title, year, poster, genre, plot, rating, mood, note } = req.body;

  try {
    const existing = await WatchlistEntry.findOne({ imdbID });
    if (!existing) {
      await WatchlistEntry.create({
        imdbID, title, year, poster, genre, plot, rating, mood, note
      });
    }
  } catch (err) {
    console.error('Add error:', err.message);
  }

  res.redirect('/watchlist');
});

router.post('/delete/:id', async (req, res) => {
  try {
    await WatchlistEntry.findByIdAndDelete(req.params.id);
  } catch (err) {
    console.error('Delete error:', err.message);
  }
  res.redirect('/watchlist');
});

router.post('/watched/:id', async (req, res) => {
  try {
    const entry = await WatchlistEntry.findById(req.params.id);
    entry.watched = !entry.watched;
    await entry.save();
  } catch (err) {
    console.error('Watched toggle error:', err.message);
  }
  res.redirect('/watchlist');
});

module.exports = router;