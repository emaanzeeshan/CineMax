import { Link } from 'react-router-dom'
import Art from './Art'
export default function MovieCard({ movie }) {
  return (
    <article className="movie">
      <Link to={`/movies/${movie.id}`}>
        <Art src={movie.poster} alt={`${movie.title} poster`} />
        <h3>{movie.title}</h3>
      </Link>
      <p>{movie.genre}, {movie.duration}</p>
      <p>{movie.language} <span className="rating">{movie.rating}</span></p>
      <Link className="text-link" to={`/movies/${movie.id}`}>View details</Link>
    </article>
  )
}
