import useT from '../../hooks/useT';

const tones = ['emerald', 'sand', 'sky', 'ivory'];
const colors = ['#1f7a3f', '#c28b26', '#2b6cb0', '#2d6a64'];

export default function Stats({ items }) {
  const t = useT();
  return (
    <div className="stats">
      {items.map((s, i) => (
        <div key={i} className={`stat-card card-tone-${tones[i % 4]}`}>
          <b className="ring" style={{ borderColor: colors[i % 4], color: colors[i % 4] }}>{s.value}</b>
          <span>{t(s.label)}</span>
        </div>
      ))}
    </div>
  );
}
