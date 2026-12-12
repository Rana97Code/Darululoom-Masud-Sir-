import { nav } from '../../data/content';
import useT from '../../hooks/useT';

export default function PageHeader({ path, title, intro }) {
  const t = useT();
  const resolvedTitle = title ? t(title) : t(nav.find(([to]) => to === path)?.[1]);
  return (
    <div className="banner">
      <div className="wrap">
        <h1>{resolvedTitle}</h1>
        {intro && <p className="banner-intro">{t(intro)}</p>}
      </div>
    </div>
  );
}
