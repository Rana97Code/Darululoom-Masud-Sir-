import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, Phone, Mail, ArrowUp } from 'lucide-react';
import { setLang, toggleMenu, closeMenu } from '../../features/ui/uiSlice';
import { nav, site } from '../../data/content';
import useT from '../../hooks/useT';

const langs = [
  ['bn', 'বাংলা'],
  ['en', 'English'],
  ['ar', 'العربية'],
];

export default function Header() {
  const { lang, menuOpen } = useSelector((s) => s.ui);
  const dispatch = useDispatch();
  const t = useT();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 250);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLangButtons = () =>
    langs.map(([code, label]) => (
      <button
        key={code}
        type="button"
        aria-pressed={lang === code}
        onClick={() => dispatch(setLang(code))}
      >
        {label}
      </button>
    ));

  return (
    <>
      <header className="site-header" dir="ltr">
        <div className="wrap top">
          <Link to="/" className="brand" onClick={() => dispatch(closeMenu())}>
            <img src={site.logo} loading="lazy"  decoding="async"  alt="Darul Uloom Islamia Logo" />
            <div className="brand-names">
              <span className="bn-name">{site.name[0]}</span>
              <span className="ar-name" lang="ar">{site.name[2]}</span>
              <span className="en-name">{site.name[1]}</span>
            </div>
          </Link>

          <div className="header-right">
            <div className="contact">
              <a href={`tel:${site.phone}`} className="contact-item">
                <Phone size={15} />
                <span>{site.phone}</span>
              </a>
              <a href={`mailto:${site.email}`} className="contact-item">
                <Mail size={15} />
                <span>{site.email}</span>
              </a>

              <div className="langs" role="group" aria-label="Language selector">
                {renderLangButtons()}
              </div>
            </div>

            <button
              type="button"
              className="burger"
              onClick={() => dispatch(toggleMenu())}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <nav className={menuOpen ? 'menu open' : 'menu'}>
          <div className="wrap">
            <div className="mobile-langs" role="group" aria-label="Mobile language selector">
              {renderLangButtons()}
            </div>

            {nav.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => dispatch(closeMenu())}
              >
                {t(label)}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <button
        type="button"
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}