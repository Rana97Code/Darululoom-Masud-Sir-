import useT from '../../hooks/useT';

export default function Section({ title, children, tint }) {
  const t = useT();
  return (
    <section className={tint ? 'section tint' : 'section'}>
      <div className="wrap">
        {title && <h2>{t(title)}</h2>}
        {children}
      </div>
    </section>
  );
}
