import useT from '../../hooks/useT';

export default function Feature({ title, image, reverse, children }) {
  const t = useT();
  return (
    <div className={reverse ? 'feature reverse card-tone-emerald' : 'feature card-tone-ivory'}>
      <img src={image} alt={t(title)} />
      <div>
        <h2>{t(title)}</h2>
        <p>{t(children)}</p>
      </div>
    </div>
  );
}
