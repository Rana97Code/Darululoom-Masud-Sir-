import { Link, NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, Phone } from 'lucide-react';
import { setLang, toggleMenu, closeMenu } from '../../features/ui/uiSlice';
import { nav, site } from '../../data/content';
import useT from '../../hooks/useT';

export default function Header() {
  const { lang, menuOpen } = useSelector((s) => s.ui);
  const dispatch = useDispatch();
  const t = useT();
  return (
    <header>
      <div className="wrap bar">
        <Link to="/" className="brand" onClick={() => dispatch(closeMenu())}>
          <img src={site.logo} alt="" width="44" height="44" /><b>{t(site.name)}</b>
        </Link>
        <a className="phone" href={`tel:${site.phone}`}><Phone size={16} /> <bdi>{site.phone}</bdi></a>
        <select value={lang} onChange={(e) => dispatch(setLang(e.target.value))} aria-label="Language">
          <option value="bn">বাংলা</option><option value="en">English</option><option value="ar">عربي</option>
        </select>
        <button className="burger" onClick={() => dispatch(toggleMenu())} aria-label="Menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      <nav className={menuOpen ? 'wrap open' : 'wrap'}>
        {nav.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => dispatch(closeMenu())}>{t(label)}</NavLink>
        ))}
      </nav>
    </header>
  );
}
