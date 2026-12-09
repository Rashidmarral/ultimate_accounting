import { useEffect, useState } from 'react';
import { useLang } from '../lang.jsx';
import { company } from '../config.js';
import Icon from './Icon.jsx';

// Click-to-call button (shown only when a phone number is set) and a back-to-top button.
export default function CallFab() {
  const { t } = useLang();
  const [top, setTop] = useState(false);
  useEffect(() => {
    const on = () => setTop(window.scrollY > 700);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const call = t({ en: 'Call us', ar: 'اتصل بنا' });
  return (
    <div className="call-fab">
      {top && <button type="button" className="to-top" aria-label={t({ en: 'Back to top', ar: 'العودة للأعلى' })} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="arrow" size={20} /></button>}
      {company.phone && <a href={`tel:${company.phone.replace(/[^\d+]/g, '')}`} className="call-btn" aria-label={call}><Icon name="phone" size={24} /></a>}
    </div>
  );
}
