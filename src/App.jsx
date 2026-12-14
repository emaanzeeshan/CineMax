import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Cinemas from './pages/Cinemas'
import Pending from './pages/Pending'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/cinemas" element={<Cinemas />} />
        {[['/movies/:id', 'Movie details'], ['/booking/:id', 'Booking'], ['/signin', 'Sign in'], ['/signup', 'Sign up'], ['/bookings', 'My bookings'], ['/admin', 'Admin']].map(([path, title]) =>
          <Route key={path} path={path} element={<Pending title={title} />} />)}
        <Route path="*" element={<section className="section page"><h1>Page not found</h1><Link className="text-link" to="/">Go home</Link></section>} />
      </Routes>
    </Layout>
  )
}
