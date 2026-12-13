import useT from '../../hooks/useT';

export default function TeamCard({
  name,
  role,
  image = '/images/person.svg',
  className = '',
}) {
  const t = useT();

  return (
    <article className={`team card-tone-sky ${className}`.trim()}>
      <div className="team-media">
        <img
          src={image}
          alt={t(name)}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="team-info">
        <h3>{t(name)}</h3>
        {role && <small>{t(role)}</small>}
      </div>
    </article>
  );
}