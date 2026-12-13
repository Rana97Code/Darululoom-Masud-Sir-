export default function CardGrid({ items }) {
  return (
    <ul className="grid">
      {items.map(({ icon: Icon, title, text, image }) => (
        <li key={title} className="card">
          {image && <img className="cover" src={image} alt="" loading="lazy"  decoding="async" />}
          <span className="icon"><Icon size={26} aria-hidden="true" /></span>
          <h3>{title}</h3><p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
