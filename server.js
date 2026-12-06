require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const movieRoutes = require('./routes/movies');
const watchlistRoutes = require('./routes/watchlist');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB error:', err.message));

app.use('/movies', movieRoutes);
app.use('/watchlist', watchlistRoutes);

app.get('/', (req, res) => {
  res.redirect('/movies');
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});