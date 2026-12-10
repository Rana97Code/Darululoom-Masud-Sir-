export default function Section({ title, children, tint }) {
  return (
    <section className={tint ? 'section tint' : 'section'}>
      <div className="wrap">{title && <h2>{title}</h2>}{children}</div>
    </section>
  );
}
