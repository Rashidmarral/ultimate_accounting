import { useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import { useSite } from '../content-context.jsx';
import { api } from '../api.js';
import { Link } from 'react-router-dom';
import { quote as Q, legal } from '../content.js';
import { company } from '../config.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

const EMPTY = { services: [], ptype: '', city: '', location: '', qty: '', unit: '', budget: '', start: '', docs: [], scope: '', name: '', company: '', phone: '', email: '', contactm: '', notes: '', agree: true, website: '' };

export default function Quote() {
  const { t } = useLang();
  const { apiOnline } = useSite();
  const [step, setStep] = useState(0);
  const [f, setF] = useState(EMPTY);
  const [st, setSt] = useState({ s: 'idle', msg: '' });
  const [warn, setWarn] = useState('');
  const top = useRef(null);
  const L = Q.labels, O = Q.options;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggle = (k, v) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const go = (n) => { setStep(n); setWarn(''); top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  const next = () => {
    if (step === 0 && !f.services.length) return setWarn(t(Q.needService));
    go(step + 1);
  };

  const Pills = ({ k, items }) => (
    <div className="pills">
      {items.map((o) => (
        <button type="button" key={o.en} className={`pill ${f[k].includes(o.en) ? 'on' : ''}`} onClick={() => toggle(k, o.en)}>
          <i><Icon name="check" size={14} /></i>{t(o)}
        </button>
      ))}
    </div>
  );
  const Select = ({ k, items, req }) => (
    <select required={req} value={f[k]} onChange={set(k)}>
      <option value="">—</option>
      {items.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
    </select>
  );

  const payload = () => {
    const d = {
      'Services': f.services, 'Project type': f.ptype, 'City / region': f.city, 'Site location': f.location,
      'Approx. size': f.qty ? `${f.qty} ${f.unit}` : f.unit, 'Budget': f.budget, 'Expected start': f.start,
      'Readiness': f.docs, 'Scope of work': f.scope, 'Preferred contact': f.contactm,
    };
    return { name: f.name, company: f.company, phone: f.phone, email: f.email, message: f.notes, details: d, website: f.website };
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!f.agree) return;
    const p = payload();
    setSt({ s: 'sending', msg: '' });
    try {
      const r = await api('/quote', { method: 'POST', json: p });
      setSt({ s: 'ok', msg: '', ref: r?.ref });
      setF(EMPTY);
    } catch (err) {
      // Backend unreachable → offer WhatsApp / email so the lead is never lost.
      const text = `Quote request\n${Object.entries(p.details).filter(([, v]) => v && v.length).map(([k, v]) => `${k}: ${[].concat(v).join(', ')}`).join('\n')}\n\n${p.name} ${p.company}\n${p.phone} ${p.email}\n${p.message}`;
      if (!apiOnline && company.whatsapp) { window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank'); setSt({ s: 'idle', msg: '' }); }
      else if (!apiOnline && company.email) { window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Quote request – ' + p.name)}&body=${encodeURIComponent(text)}`; setSt({ s: 'idle', msg: '' }); }
      else setSt({ s: 'err', msg: err.message });
    }
  };

  return (
    <>
      <PageHero data={Q.title} sub={Q.sub} />
      <section className="section quote-sec">
        <div className="container quote-grid" ref={top}>
          <Reveal className="quote-card">
            {st.s === 'ok' ? (
              <div className="form-ok big"><Icon name="check" size={46} /><h3>{t(Q.okTitle)}</h3><p>{t(Q.okText)}</p>
                {st.ref && <p className="ref-line">{t({ en: 'Reference', ar: 'رقم المرجع' })}: <b dir="ltr">{st.ref}</b></p>}
                <button className="btn btn-navy" onClick={() => { setSt({ s: 'idle', msg: '' }); go(0); }}>{t({ en: 'New request', ar: 'طلب جديد' })}</button></div>
            ) : (
              <form onSubmit={submit}>
                <ol className="q-steps">
                  {Q.steps.map((s, i) => <li key={i} className={i === step ? 'on' : i < step ? 'done' : ''}><b>{i < step ? <Icon name="check" size={16} /> : i + 1}</b><span>{t(s)}</span></li>)}
                </ol>

                {step === 0 && (
                  <div className="q-pane">
                    <h3>{t(Q.s1)}</h3>
                    <label className="q-l">{t(L.service)}</label>
                    <Pills k="services" items={O.services} />
                    <div className="two">
                      <div><label className="q-l">{t(L.ptype)}</label><Select k="ptype" items={O.ptype} req /></div>
                      <div><label className="q-l">{t(L.city)}</label><Select k="city" items={O.cities} req /></div>
                    </div>
                    <label className="q-l">{t(L.location)}</label>
                    <input value={f.location} onChange={set('location')} maxLength={250} />
                  </div>
                )}

                {step === 1 && (
                  <div className="q-pane">
                    <h3>{t(Q.s2)}</h3>
                    <div className="two">
                      <div><label className="q-l">{t(L.qty)}</label><input type="number" min="0" inputMode="decimal" value={f.qty} onChange={set('qty')} /></div>
                      <div><label className="q-l">{t(L.unit)}</label><Select k="unit" items={O.unit} /></div>
                    </div>
                    <div className="two">
                      <div><label className="q-l">{t(L.budget)}</label><Select k="budget" items={O.budget} /></div>
                      <div><label className="q-l">{t(L.start)}</label><Select k="start" items={O.start} /></div>
                    </div>
                    <label className="q-l">{t(L.scope)}</label>
                    <Select k="scope" items={O.scope} />
                    <label className="q-l">{t(L.docs)}</label>
                    <Pills k="docs" items={O.docs} />
                  </div>
                )}

                {step === 2 && (
                  <div className="q-pane">
                    <h3>{t(Q.s3)}</h3>
                    <div className="two">
                      <div><label className="q-l">{t(L.name)} *</label><input required value={f.name} onChange={set('name')} maxLength={150} /></div>
                      <div><label className="q-l">{t(L.company)}</label><input value={f.company} onChange={set('company')} maxLength={190} /></div>
                    </div>
                    <div className="two">
                      <div><label className="q-l">{t(L.phone)} *</label><input required type="tel" dir="ltr" inputMode="tel" pattern="[0-9+\s()-]{8,}" value={f.phone} onChange={set('phone')} maxLength={40} /></div>
                      <div><label className="q-l">{t(L.email)}</label><input type="email" dir="ltr" value={f.email} onChange={set('email')} /></div>
                    </div>
                    <label className="q-l">{t(L.contactm)}</label>
                    <Select k="contactm" items={O.contactm} />
                    <label className="q-l">{t(L.notes)}</label>
                    <textarea rows="4" value={f.notes} onChange={set('notes')} maxLength={4000} />
                    <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
                    <label className="chk"><input type="checkbox" required checked={f.agree} onChange={(e) => setF({ ...f, agree: e.target.checked })} /> <span>{t(Q.consent)} <Link to="/privacy">{t(legal.ui.privacy)}</Link></span></label>
                  </div>
                )}

                {warn && <p className="form-err">{warn}</p>}
                {st.s === 'err' && <p className="form-err">{st.msg}</p>}
                <div className="q-nav">
                  {step > 0 ? <button type="button" className="btn btn-ghost-dark" onClick={() => go(step - 1)}><Icon name="arrow" size={18} className="flip rev" /> {t(Q.back)}</button> : <span />}
                  {step < 2
                    ? <button type="button" className="btn btn-red" onClick={next}>{t(Q.next)} <Icon name="arrow" size={18} className="flip" /></button>
                    : <button type="submit" className="btn btn-red" disabled={st.s === 'sending'}>{st.s === 'sending' ? '…' : t(Q.submit)} <Icon name="arrow" size={18} className="flip" /></button>}
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={120} className="quote-side">
            <ul className="perks">
              {Q.perks.map((p, i) => <li key={i}><span><Icon name={p.icon} size={22} /></span><div><b>{t(p.t)}</b><p>{t(p.d)}</p></div></li>)}
            </ul>
            {(company.phone || company.whatsapp) && (
              <div className="urgent">
                <b>{t({ en: 'Urgent project?', ar: 'مشروع عاجل؟' })}</b>
                {company.phone && <a href={`tel:${company.phone}`} dir="ltr"><Icon name="phone" size={18} /> {company.phone}</a>}
                {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> WhatsApp</a>}
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
