import { useEffect } from 'react';
import { useLang } from '../lang.jsx';
import { services, equipment, credentials, about, home, site } from '../content.js';
import { company } from '../config.js';

// Print-ready company profile (A4). Open /company-profile?lang=en|ar and "Save as PDF", or run scripts/render-profile.cjs.
export default function CompanyProfile() {
  const { t, lang } = useLang();
  useEffect(() => { document.title = t(company.name) + ' – Profile'; }, [t]);
  const L = (en, ar) => (lang === 'ar' ? ar : en);
  return (
    <div className="prof">
      <section className="prof-cover">
        <img src={site.logo} alt="" />
        <h1>{t(company.name)}</h1>
        <p>{t(home.tagline)}</p>
        <div className="prof-bar" />
        <small>{t(company.address)}</small>
        <small>{L('CR', 'السجل التجاري')} {company.crNumber} · {L('VAT', 'الرقم الضريبي')} {company.vatNumber}</small>
      </section>

      <section className="prof-page">
        <h2>{L('About the company', 'نبذة عن الشركة')}</h2>
        <p>{t(about.p1)}</p>
        <div className="prof-facts">
          <div><b>{L('Activity', 'النشاط')}</b>{t(company.activity)}</div>
          <div><b>{L('Entity', 'الكيان')}</b>{t(company.entityType)}</div>
          <div><b>{L('Established', 'التأسيس')}</b>{company.established}</div>
          <div><b>{L('Headquarters', 'المقر')}</b>{L('Makkah, Saudi Arabia', 'مكة المكرمة، المملكة العربية السعودية')}</div>
        </div>
        <h2>{L('Our services', 'خدماتنا')}</h2>
        <ul className="prof-list two">{services.items.map((s, i) => <li key={i}><b>{t(s.t)}</b><span>{t(s.d)}</span></li>)}</ul>
      </section>

      <section className="prof-page">
        <h2>{L('Equipment fleet', 'أسطول المعدات')}</h2>
        <ul className="prof-list two">{equipment.items.map((e, i) => <li key={i}><b>{t(e.t)}</b><span>{t(e.d)}</span></li>)}</ul>
        <h2>{L('Registrations & licences', 'التسجيلات والتراخيص')}</h2>
        <table className="prof-tbl"><tbody>
          {credentials.items.map((c, i) => <tr key={i}><th>{t(c.t)}</th><td>{t(c.issuer)}</td><td dir="ltr">{company[c.value]}</td></tr>)}
        </tbody></table>
        <h2>{L('Contact', 'التواصل')}</h2>
        <p>{t(company.address)} · <bdi dir="ltr">{company.shortAddress}</bdi>{company.phone && <> · <bdi dir="ltr">{company.phone}</bdi></>}{company.email && <> · {company.email}</>}</p>
      </section>
    </div>
  );
}
