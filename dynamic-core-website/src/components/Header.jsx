import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { ui, } from '../content.js';
import { company } from '../config.js';
import { site } from '../content.js';
import Icon from './Icon.jsx';
import Vision2030 from './Vision2030.jsx';

const links = [
  ['/', 'home'],
  ['/about', 'about'],
  ['/services', 'services'],
  ['/projects', 'projects'],
  ['/equipment', 'equipment'],
  ['/credentials', 'credentials'],
  ['/contact', 'contact'],
];

export default function Header() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-in">
        <Link to="/" className="brand" aria-label={t(company.name)}>
          <img src={site.logo} alt={t(company.name)} />
        </Link>

        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.filter(([, k]) => t(ui.nav[k])).map(([to, k]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {t(ui.nav[k])}
            </NavLink>
          ))}
          <Link to="/quote" className="btn btn-red nav-cta">{t(ui.cta.quote)}</Link>
        </nav>

        <div className="header-tools">
          <span className="v2030-head"><Vision2030 height={42} /></span>
          <button className="lang-btn" onClick={toggle} aria-label="Switch language">
            <Icon name="globe" size={18} />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
