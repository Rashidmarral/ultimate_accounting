import Chevrons from './Chevrons.jsx';
import { useLang } from '../lang.jsx';

// "ABOUT US | عن الشركة" style title: current language large, other language as a sub-label.
export default function SectionTitle({ data, sub, light = true, center = false }) {
  const { lang } = useLang();
  const other = lang === 'en' ? 'ar' : 'en';
  return (
    <div className={`section-title ${light ? 'on-dark' : 'on-light'} ${center ? 'center' : ''}`}>
      <div className="st-row">
        <span className="st-bar" />
        <h2>{data[lang]}</h2>
        <Chevrons />
      </div>
      <p className="st-alt" lang={other}>{data[other]}</p>
      {sub && <p className="st-sub">{sub[lang]}</p>}
    </div>
  );
}
