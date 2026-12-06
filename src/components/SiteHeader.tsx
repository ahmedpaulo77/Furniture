import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { brand } from '../content/catalog'

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/collection', label: 'المعرض' },
  { to: '/materials', label: 'الأقمشة' },
  { to: '/about', label: 'الورشة' },
  { to: '/contact', label: 'تواصل' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">{brand.name}</span>
          <span className="logo-sub">{brand.latin}</span>
        </Link>

        <nav className="main-nav" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="masthead-actions">
          <a className="btn btn-ghost btn-sm" href={`tel:+${brand.phone}`}>
            {brand.phoneLabel}
          </a>
          <Link className="btn btn-dark btn-sm" to="/collection">
            اطلب قطعة
          </Link>
          <button
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? 'mobile-link is-active' : 'mobile-link')}
          >
            {link.label}
          </NavLink>
        ))}
        <a className="mobile-link is-cta" href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
          واتساب المعرض
        </a>
      </div>
    </header>
  )
}
