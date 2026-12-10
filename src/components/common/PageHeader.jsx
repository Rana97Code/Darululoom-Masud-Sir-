import { nav } from '../../data/content';
import useT from '../../hooks/useT';

export default function PageHeader({ path, icon: Icon, intro }) {
  const t = useT();
  return (
    <div className="banner">
      <Icon size={40} aria-hidden="true" />
      <h1>{t(nav.find(([to]) => to === path)[1])}</h1>
      <p>{intro}</p>
    </div>
  );
}
