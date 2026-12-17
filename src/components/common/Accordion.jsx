import { useState } from 'react';
import useT from '../../hooks/useT';
import { MotionDisclosure } from './MotionPrimitives';

export default function Accordion({ items, openFirst }) {
  const t = useT();
  const [openIndex, setOpenIndex] = useState(openFirst && items.length > 0 ? 0 : null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="accordion-list">
      {items.map((it, i) => (
        <MotionDisclosure
          key={i}
          isOpen={openIndex === i}
          onToggle={() => handleToggle(i)}
          className="acc card-tone-ivory"
          summaryContent={t(it.title)}
        >
          <div className="acc-panel">{it.body}</div>
        </MotionDisclosure>
      ))}
    </div>
  );
}