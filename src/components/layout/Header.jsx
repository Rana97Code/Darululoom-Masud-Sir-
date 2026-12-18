import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, Phone, Mail, ArrowUp } from 'lucide-react';
import { setLang, toggleMenu, closeMenu } from '../../features/ui/uiSlice';
import { siteApi } from '../../services/endpoints';
import { useAsyncData } from '../../hooks/useAsyncData';
import ActionButton from '../common/ActionButton';
import useT from '../../hooks/useT';

const langs = [
  ['bn', 'বাংলা'],
  ['en', 'English'],
  ['ar', 'العربية'],
];

function getNetworkProgressDuration() {
  let baseMs = 950;

  const conn =
    typeof navigator !== 'undefined' &&
    (navigator.connection || navigator.mozConnection || navigator.webkitConnection);

  if (conn) {
    if (conn.saveData) {
      baseMs += 1100;
    }

    const effectiveType = conn.effectiveType;
    if (effectiveType === 'slow-2g') {
      baseMs = 4200;
    } else if (effectiveType === '2g') {
      baseMs = 2800;
    } else if (effectiveType === '3g') {
      baseMs = 1550;
    } else if (effectiveType === '4g') {
      baseMs = 900;
    }

    if (typeof conn.downlink === 'number' && conn.downlink > 0) {
      const scaled = Math.round(520 + (18 / Math.max(conn.downlink, 0.15)) * 120);
      baseMs = Math.max(500, Math.min(4500, Math.round((baseMs + scaled) / 2)));
    }
  }

  return baseMs;
}

export default function Header() {
  const { lang, menuOpen } = useSelector((s) => s.ui);
  const dispatch = useDispatch();
  const t = useT();
  const { pathname, search } = useLocation();

  const siteQ = useAsyncData(siteApi.getSite, []);
  const navQ = useAsyncData(siteApi.getNav, []);
  const site = siteQ.data;
  const navList = Array.isArray(navQ.data) ? navQ.data : [];
  const brandNames = Array.isArray(site?.name) ? site.name : [];

  const topRef = useRef(null);
  const navRef = useRef(null);
  const hideTimerRef = useRef(null);
  const [isSticky, setIsSticky] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [progressActive, setProgressActive] = useState(true);
  const [durationMs, setDurationMs] = useState(() => getNetworkProgressDuration());

  useEffect(() => {
    const onScroll = () => {
      const topHeight = topRef.current ? topRef.current.offsetHeight : 100;
      if (navRef.current && !isSticky) {
        setNavHeight(navRef.current.offsetHeight);
      }
      setIsSticky(window.scrollY >= topHeight);
      setShowScrollTop(window.scrollY > 250);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isSticky]);

  useEffect(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }

    const nextDuration = getNetworkProgressDuration();
    setDurationMs(nextDuration);
    setProgressKey((k) => k + 1);
    setProgressActive(true);

    hideTimerRef.current = setTimeout(() => {
      setProgressActive(false);
    }, nextDuration + 240);

    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [pathname, search]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLangButtons = (variant = 'lang', effect = 'fade-click') =>
    langs.map(([code, label]) => (
      <ActionButton
        key={code}
        variant={variant}
        effect={effect}
        active={lang === code}
        onClick={() => dispatch(setLang(code))}
      >
        {label}
      </ActionButton>
    ));

  return (
    <>
      <header className="site-header" dir="ltr">
        <div
          key={progressKey}
          className={`nav-progress${progressActive ? ' is-running' : ' is-done'}`}
          style={{ '--net-duration': `${durationMs}ms` }}
          dir="ltr"
          aria-hidden="true"
        >
          <span className="nav-progress__track">
            <span className="nav-progress__water-ball" />
          </span>
        </div>

        <div className="wrap top" ref={topRef}>
          <Link to="/" className="brand" onClick={() => dispatch(closeMenu())}>
            {site?.logo && (
              <img src={site.logo} decoding="async" alt="Darul Uloom Islamia Logo" />
            )}
            <div className="brand-names">
              <span className="bn-name">{brandNames[0] || ''}</span>
              <span className="ar-name" lang="ar">{brandNames[2] || ''}</span>
              <span className="en-name">{brandNames[1] || ''}</span>
            </div>
          </Link>

          <div className="header-right">
            <div className="contact">
              {site?.phone && (
                <a href={`tel:${site.phone}`} className="contact-item">
                  <Phone size={15} />
                  <span>{site.phone}</span>
                </a>
              )}
              {site?.email && (
                <a href={`mailto:${site.email}`} className="contact-item">
                  <Mail size={15} />
                  <span>{site.email}</span>
                </a>
              )}

              <div className="langs" role="group" aria-label="Language selector">
                {renderLangButtons('lang', 'fade-click')}
              </div>
            </div>

            <ActionButton
              variant="icon"
              effect="fade-click"
              className="burger"
              icon={menuOpen ? <X size={24} /> : <Menu size={24} />}
              onClick={() => dispatch(toggleMenu())}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            />
          </div>
        </div>

        {isSticky && <div style={{ height: navHeight }} aria-hidden="true" />}

        <nav
          ref={navRef}
          className={`menu${menuOpen ? ' open' : ''}${isSticky ? ' is-sticky' : ''}`}
        >
          <div className="wrap">
            <div className="mobile-langs" role="group" aria-label="Mobile language selector">
              {renderLangButtons('lang', 'fade-click')}
            </div>

            {navList.map(([to, label]) => (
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

      <ActionButton
        variant="icon"
        effect="pulse"
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        icon={<ArrowUp size={20} />}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      />
    </>
  );
}