import { useState } from 'react';
import { useLang } from '../lang.jsx';
import { useSite } from '../content-context.jsx';
import { api } from '../api.js';
import { Link } from 'react-router-dom';
import { contact, legal } from '../content.js';
import { company } from '../config.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Contact() {
  const { t } = useLang();
  const { apiOnline } = useSite();
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '', website: '' });
  const [status, setStatus] = useState({ s: 'idle', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const canMail = !!company.email;
  const canWa = !!company.whatsapp;
  const showForm = true;

  const body = `${f.message}\n\n— ${f.name}\n${f.phone}\n${f.email}`;
  const submit = async (e) => {
    e.preventDefault();
    setStatus({ s: 'sending', msg: '' });
    try {
      const r = await api('/contact', { method: 'POST', json: f });
      setStatus({ s: 'ok', msg: '', ref: r?.ref });
      setF({ name: '', email: '', phone: '', message: '', website: '' });
    } catch (err) {
      // Backend unreachable → fall back to e-mail / WhatsApp when configured.
      if (!apiOnline && canMail) { window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Website enquiry – ' + f.name)}&body=${encodeURIComponent(body)}`; setStatus({ s: 'idle', msg: '' }); }
      else if (!apiOnline && canWa) { window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`, '_blank'); setStatus({ s: 'idle', msg: '' }); }
      else setStatus({ s: 'err', msg: err.message });
    }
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
              {(company.hours?.en || company.hours?.ar) && <li><span className="ci"><Icon name="clock" size={22} /></span><div><b>{t({ en: 'Working hours', ar: 'ساعات العمل' })}</b><p>{t(company.hours)}</p></div></li>}
              {canWa && <li><span className="ci"><Icon name="whatsapp" size={22} /></span><div><b>{t(contact.wa)}</b><p><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" dir="ltr">+{company.whatsapp}</a></p></div></li>}
            </ul>
          </Reveal>

          {showForm && (
            <Reveal delay={100} className="contact-form">
              <h3>{t(contact.formTitle)}</h3>
              {status.s === 'ok' ? (
                <div className="form-ok"><Icon name="check" size={34} /><p>{t({ en: 'Thank you! Your message was sent. We will contact you shortly.', ar: 'شكراً لك! تم إرسال رسالتك وسنتواصل معك قريباً.' })}</p>
                  <button className="btn btn-navy" onClick={() => setStatus({ s: 'idle', msg: '' })}>{t({ en: 'Send another', ar: 'إرسال رسالة أخرى' })}</button></div>
              ) : (
                <form onSubmit={submit}>
                  <input required placeholder={t(contact.name)} value={f.name} onChange={set('name')} maxLength={150} />
                  <div className="two">
                    <input type="email" placeholder={t(contact.email)} value={f.email} onChange={set('email')} />
                    <input type="tel" placeholder={t(contact.phone)} value={f.phone} onChange={set('phone')} />
                  </div>
                  <textarea required rows="5" placeholder={t(contact.message)} value={f.message} onChange={set('message')} maxLength={5000} />
                  <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
                  <p className="consent">{t(legal.ui.agree)} <Link to="/privacy">{t(legal.ui.privacy)}</Link>.</p>
                  {status.s === 'err' && <p className="form-err">{status.msg}</p>}
                  <button className="btn btn-red" type="submit" disabled={status.s === 'sending'}>{t({ en: status.s === 'sending' ? 'Sending…' : 'Send Message', ar: status.s === 'sending' ? 'جارٍ الإرسال…' : 'إرسال الرسالة' })} <Icon name="arrow" size={18} className="flip" /></button>
                </form>
              )}
            </Reveal>
          )}
        </div>

        <div className="container">
          <Reveal className="map">
            <iframe title="Map" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
