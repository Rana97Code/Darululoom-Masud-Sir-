import { Phone, MapPin, MessageCircle } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import InquiryForm from '../components/common/InquiryForm';
import { site } from '../data/content';

const map = 'https://maps.google.com/maps?q=' + encodeURIComponent('Bamandanga, Sundarganj, Gaibandha') + '&output=embed';
const ways = [
  [Phone, 'Call us', site.phone, `tel:${site.phone}`],
  [MessageCircle, 'WhatsApp', 'Send a message', site.whatsapp],
  [MapPin, 'Find us', site.address, map.replace('&output=embed', '')],
];

export default function Contact() {
  return (
    <>
      <PageHeader path="/contact" icon={Phone} intro="Call, message or visit. We are glad to help." />
      <Section>
        <div className="grid">{ways.map(([Icon, title, text, href]) => (
          <a key={title} className="card center" href={href}><span className="icon"><Icon /></span><h3>{title}</h3><p><bdi>{text}</bdi></p></a>
        ))}</div>
      </Section>
      <Section title="Send a message" tint>
        <div className="split">
          <InquiryForm subject="CONTACT" fields={[['Name'], ['Phone', 'tel'], ['Message', 'textarea']]} />
          <iframe title="Map of the area" src={map} loading="lazy" />
        </div>
      </Section>
    </>
  );
}
