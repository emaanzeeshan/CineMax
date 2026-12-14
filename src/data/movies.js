// Sample content only. Replace with Express/Oracle API responses later.
const m = (id, title, genre, duration, language, rating, status = 'now') =>
  ({ id, title, genre, duration, language, rating, status, poster: `/assets/images/movies/movie-${id}.jpg` })
export const movies = [
  m('interstellar', 'Interstellar', 'Science Fiction', '2h 49m', 'English', 'PG-13'),
  m('inception', 'Inception', 'Thriller', '2h 28m', 'English', 'PG-13'),
  m('dune', 'Dune', 'Adventure', '2h 35m', 'English', 'PG-13'),
  m('maula-jatt', 'The Legend of Maula Jatt', 'Action', '2h 33m', 'Punjabi', 'TBC'),
  m('untitled-drama', 'Untitled Drama', 'Drama', 'TBC', 'Urdu', 'TBC', 'upcoming'),
  m('untitled-comedy', 'Untitled Comedy', 'Comedy', 'TBC', 'Urdu', 'TBC', 'upcoming'),
]
export const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Science Fiction', 'Thriller']
export const cinemas = ['Lahore', 'Karachi', 'Islamabad']
