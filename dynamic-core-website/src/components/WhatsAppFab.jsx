import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { company } from '../config.js';
import Icon from './Icon.jsx';

// Floating "chat with us" button. Uses the WhatsApp number saved in the admin panel;
// until a number is set it points visitors to the contact page.
export default function WhatsAppFab() {
  const { t } = useLang();
  const [tip, setTip] = useState(false);
  useEffect(() => { const a = setTimeout(() => setTip(true), 3500), b = setTimeout(() => setTip(false), 10500); return () => { clearTimeout(a); clearTimeout(b); }; }, []);
  const label = t({ en: 'Chat with us on WhatsApp', ar: 'تواصل معنا عبر واتساب' });
  const text = t({ en: 'Hello Dynamic Core, I would like to enquire about your services.', ar: 'السلام عليكم، أود الاستفسار عن خدماتكم.' });
  const inner = <><span className="wa-ring" /><Icon name="whatsapp" size={30} /></>;
  return (
    <div className="wa-fab">
      {tip && <span className="wa-tip">{label}</span>}
      {company.whatsapp
        ? <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" aria-label={label}>{inner}</a>
        : <Link to="/contact" aria-label={label}>{inner}</Link>}
    </div>
  );
}
