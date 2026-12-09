import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { ui, legal, tracking, reviews } from '../content.js';
import { company } from '../config.js';
import { site } from '../content.js';
const SOCIAL = { x: 'X', instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', snapchat: 'Snapchat', tiktok: 'TikTok' };
import Vision2030 from './Vision2030.jsx';
import Icon from './Icon.jsx';
import { hasTracking } from '../consent.js';

export default function Footer() {
  const { t, lang } = useLang();
  const nav = [['/', 'home'], ['/about', 'about'], ['/services', 'services'], ['/projects', 'projects'], ['/equipment', 'equipment'], ['/credentials', 'credentials'], ['/careers', 'careers'], ['/contact', 'contact']];
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="foot-logo"><img src={site.logo} alt={t(company.name)} /></div>
          <p className="foot-blurb">{t(ui.footer.blurb)}</p>
          <div className="foot-v2030"><Vision2030 height={56} light /></div>
        </div>
        <div>
          <h4>{t(ui.footer.links)}</h4>
          <ul>{nav.map(([to, k]) => <li key={to}><Link to={to}>{t(ui.nav[k])}</Link></li>)}
            {(lang === 'ar' ? site.profileAr : site.profileEn) && <li><a href={lang === 'ar' ? site.profileAr : site.profileEn} target="_blank" rel="noreferrer" className="foot-profile"><Icon name="doc" size={16} /> {t(legal.ui.profile)}</a></li>}
          </ul>
        </div>
        <div>
          <h4>{t(ui.footer.reach)}</h4>
          <ul className="foot-contact">
            <li><Icon name="pin" size={18} /><span>{t(company.address)}<br /><b>{company.shortAddress}</b></span></li>
            {company.phone && <li><Icon name="phone" size={18} /><a href={`tel:${company.phone}`} dir="ltr">{company.phone}</a></li>}
            {company.email && <li><Icon name="mail" size={18} /><a href={`mailto:${company.email}`}>{company.email}</a></li>}
            <li><Icon name="doc" size={18} /><span>{t({ en: 'CR', ar: 'السجل التجاري' })}: <bdi dir="ltr">{company.crNumber}</bdi><br />{t({ en: 'VAT', ar: 'الرقم الضريبي' })}: <bdi dir="ltr">{company.vatNumber}</bdi></span></li>
          </ul>
          {Object.keys(SOCIAL).some((k) => company.social?.[k]) && <div className="foot-social">{Object.entries(SOCIAL).filter(([k]) => company.social?.[k]).map(([k, n]) => <a key={k} href={company.social[k]} target="_blank" rel="noreferrer noopener">{n}</a>)}</div>}
        </div>
      </div>
      <div className="container foot-bottom">
        <span>© {new Date().getFullYear()} {t(company.name)}. {t(ui.footer.rights)}</span>
        <span className="foot-legal"><Link to="/privacy">{t(legal.ui.privacy)}</Link><Link to="/terms">{t(legal.ui.terms)}</Link><Link to="/review">{t(reviews.ui.link)}</Link>{hasTracking() && <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event('dc-cookie-settings'))}>{t(tracking.ui.settings)}</button>}</span>
      </div>
    </footer>
  );
}
