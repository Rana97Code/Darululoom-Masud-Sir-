import { MessageCircle } from 'lucide-react';
import { site } from '../../data/content';

export default function WhatsAppButton() {
  return <a className="fab" href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>;
}
