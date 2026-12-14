import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [['/', 'Home'], ['/movies', 'Movies'], ['/cinemas', 'Cinemas']]
const Brand = () => <Link to="/" className="brand">CINE<b>MAX</b></Link>

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <Brand />
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'open' : ''}>
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <NavLink to="/signin" className="push">Sign In</NavLink>
          <Link to="/signup" className="btn">Sign Up</Link>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div><Brand /><p>A university Database Systems project.</p></div>
        <div><h4>Explore</h4>{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}<Link to="/bookings">My Bookings</Link></div>
        <div><h4>Contact</h4><p>Email: to be added<br />Phone: to be added</p></div>
        <div><h4>Social</h4><p>Instagram, Facebook and YouTube links to be added</p></div>
      </footer>
    </>
  )
}
