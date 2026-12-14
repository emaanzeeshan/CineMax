import Art from '../components/Art'
import { cinemas } from '../data/movies'
export const CinemaList = () => (
  <div className="cinemas">{cinemas.map(c => (
    <article key={c}>
      <Art src={`/assets/images/cinemas/cinema-${c.toLowerCase()}.jpg`} alt={`CineMax ${c}`} />
      <h3>{c}</h3><p>Branch address to be added</p>
    </article>))}
  </div>
)
export default function Cinemas() {
  return <section className="section page"><h1>Cinemas</h1><CinemaList /></section>
}
