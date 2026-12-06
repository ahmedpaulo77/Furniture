import { Link } from 'react-router-dom'
import { brand } from '../content/catalog'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="logo-mark">{brand.name}</span>
          <p>{brand.tagline}</p>
          <p className="footer-dim">{brand.address}</p>
        </div>

        <div className="footer-col">
          <h4>المعرض</h4>
          <Link to="/collection">كل القطع</Link>
          <Link to="/collection">كنب</Link>
          <Link to="/collection">فوتيهات</Link>
          <Link to="/collection">طاولات</Link>
        </div>

        <div className="footer-col">
          <h4>الشركة</h4>
          <Link to="/about">الورشة</Link>
          <Link to="/materials">الأقمشة</Link>
          <Link to="/contact">تواصل</Link>
        </div>

        <div className="footer-col">
          <h4>تواصل</h4>
          <a href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
            واتساب {brand.phoneLabel}
          </a>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <span className="footer-dim">{brand.hours}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name} — كل الحقوق محفوظة</span>
        <span className="footer-dim">{brand.city}</span>
      </div>
    </footer>
  )
}
