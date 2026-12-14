import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { movies, genres } from '../data/movies'

export default function Movies() {
  const [params, setParams] = useSearchParams()
  const [tab, setTab] = useState(() => movies.some(m => m.status === 'now' && (!params.get('genre') || m.genre === params.get('genre'))) ? 'now' : 'upcoming')
  const [q, setQ] = useState('')
  const [lang, setLang] = useState('')
  const genre = params.get('genre') || ''
  const list = movies.filter(m => m.status === tab && m.title.toLowerCase().includes(q.toLowerCase()) && (!genre || m.genre === genre) && (!lang || m.language === lang))
  return (
    <section className="section page">
      <h1>Movies</h1>
      <div className="tabs">{[['now', 'Now Showing'], ['upcoming', 'Upcoming']].map(([v, l]) => <button key={v} aria-pressed={tab === v} onClick={() => setTab(v)}>{l}</button>)}</div>
      <div className="filters">
        <input type="search" aria-label="Search movies" placeholder="Search by title" value={q} onChange={e => setQ(e.target.value)} />
        <select aria-label="Genre" value={genre} onChange={e => setParams(e.target.value ? { genre: e.target.value } : {})}><option value="">All genres</option>{genres.map(g => <option key={g}>{g}</option>)}</select>
        <select aria-label="Language" value={lang} onChange={e => setLang(e.target.value)}><option value="">All languages</option>{['English', 'Urdu', 'Punjabi'].map(l => <option key={l}>{l}</option>)}</select>
      </div>
      {list.length ? <div className="posters">{list.map(m => <MovieCard key={m.id} movie={m} />)}</div> : <p>No movies match. Try another tab or clear a filter.</p>}
    </section>
  )
}
