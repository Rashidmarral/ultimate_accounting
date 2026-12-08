import { useState } from 'react';
import { useLang } from '../lang.jsx';
import { contact } from '../content.js';
import { company } from '../config.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Contact() {
  const { t } = useLang();
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const canMail = !!company.email;
  const canWa = !!company.whatsapp;
  const showForm = canMail || canWa;

  const body = `${f.message}\n\n— ${f.name}\n${f.phone}\n${f.email}`;
  const submit = (e) => {
    e.preventDefault();
    if (canMail) window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Website enquiry – ' + f.name)}&body=${encodeURIComponent(body)}`;
    else window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`, '_blank');
  };

  return (
    <>
      <PageHero data={contact.title} sub={contact.sub} />
      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <ul>
              <li><span className="ci"><Icon name="pin" size={22} /></span><div><b>{t(contact.address)}</b><p>{t(company.address)}</p></div></li>
              <li><span className="ci"><Icon name="doc" size={22} /></span><div><b>{t(contact.short)}</b><p dir="ltr">{company.shortAddress} · {company.buildingNo} · {company.secondaryNo} · {company.postalCode}</p></div></li>
              {company.phone && <li><span className="ci"><Icon name="phone" size={22} /></span><div><b>{t(contact.call)}</b><p><a href={`tel:${company.phone}`} dir="ltr">{company.phone}</a></p></div></li>}
              {company.email && <li><span className="ci"><Icon name="mail" size={22} /></span><div><b>{t(contact.mail)}</b><p><a href={`mailto:${company.email}`}>{company.email}</a></p></div></li>}
              {canWa && <li><span className="ci"><Icon name="whatsapp" size={22} /></span><div><b>{t(contact.wa)}</b><p><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" dir="ltr">+{company.whatsapp}</a></p></div></li>}
            </ul>
          </Reveal>

          {showForm && (
            <Reveal delay={100} className="contact-form">
              <h3>{t(contact.formTitle)}</h3>
              <form onSubmit={submit}>
                <input required placeholder={t(contact.name)} value={f.name} onChange={set('name')} />
                <div className="two">
                  <input type="email" placeholder={t(contact.email)} value={f.email} onChange={set('email')} />
                  <input type="tel" placeholder={t(contact.phone)} value={f.phone} onChange={set('phone')} />
                </div>
                <textarea required rows="5" placeholder={t(contact.message)} value={f.message} onChange={set('message')} />
                <button className="btn btn-red" type="submit">{t({ en: 'Send Message', ar: 'إرسال الرسالة' })} <Icon name="arrow" size={18} className="flip" /></button>
              </form>
            </Reveal>
          )}
        </div>

        <div className="container">
          <Reveal className="map">
            <iframe
              title="Map"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
