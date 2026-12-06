const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  imdbID: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  year: String,
  poster: String,
  genre: String,
  plot: String,
  rating: String,
  mood: String,
  note: String,
  watched: { type: Boolean, default: false },
  addedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WatchlistEntry', watchlistSchema);