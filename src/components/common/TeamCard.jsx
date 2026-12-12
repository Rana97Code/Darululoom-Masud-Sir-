import useT from '../../hooks/useT';

export default function TeamCard({ name, role, image = '/images/person.svg', className = '' }) {
  const t = useT();
  return (
    <article className={`team card-tone-sky ${className}`.trim()}>
      <img src={image} alt={t(name)} loading="lazy" />
      <div className="team-info">
        <h3>{t(name)}</h3>
        {role && <small>{t(role)}</small>}
      </div>
    </article>
  );
}
