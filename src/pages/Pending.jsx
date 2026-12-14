import { Link } from 'react-router-dom'
export default function Pending({ title }) {
  return <section className="section page"><h1>{title}</h1><p>This page is not built yet.</p><Link className="btn" to="/movies">Browse movies</Link></section>
}
