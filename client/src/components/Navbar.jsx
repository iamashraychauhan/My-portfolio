import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';

const LINKS = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/skills', 'Skills'],
  ['/resume', 'Resume'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <Link to="/" className="brand" aria-label="Home">
          <span className="brand-badge">{initials}</span>
          <span className="brand-name">{profile.firstName}<span className="dot">.</span></span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className="nav-link">{label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-pink nav-cta">Let's talk 👋</Link>
        </nav>

        <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
