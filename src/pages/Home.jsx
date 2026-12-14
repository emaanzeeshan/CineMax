import { Link } from 'react-router-dom'
import Art from '../components/Art'
import MovieCard from '../components/MovieCard'
import { movies, genres } from '../data/movies'
import { CinemaList } from './Cinemas'

export default function Home() {
  const hero = movies[0]
  return (
    <>
      <section className="hero">
        <Art className="hero-art" src="/assets/images/hero/hero-featured-movie.jpg" alt="Featured movie backdrop" />
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p>With Earth running out of time, a former pilot leads a crew through a wormhole in search of a new home.</p>
          <ul className="facts"><li>{hero.genre}</li><li>{hero.duration}</li><li className="rating">{hero.rating}</li></ul>
          <div className="actions"><Link className="btn" to={`/booking/${hero.id}`}>Book Tickets</Link><Link className="btn ghost" to="/movies">Explore Movies</Link></div>
        </div>
      </section>
      <section className="section">
        <div className="head"><h2>Now showing</h2><Link className="text-link" to="/movies">All movies</Link></div>
        <div className="posters">{movies.filter(m => m.status === 'now').map(m => <MovieCard key={m.id} movie={m} />)}</div>
      </section>
      <section className="section upcoming">
        <h2>Coming soon</h2>
        <div>{movies.filter(m => m.status === 'upcoming').map(m => (
          <Link key={m.id} to={`/movies/${m.id}`} className="soon">
            <Art src={m.poster} alt={`${m.title} poster`} />
            <div><h3>{m.title}</h3><p>{m.genre}, {m.language}</p><p>Release date to be announced</p></div>
          </Link>))}
        </div>
      </section>
      <section className="section">
        <h2>Browse by genre</h2>
        <div className="genres">{genres.map(g => <Link key={g} to={`/movies?genre=${encodeURIComponent(g)}`}>{g}</Link>)}</div>
      </section>
      <section className="section"><h2>Our cinemas</h2><CinemaList /></section>
    </>
  )
}
