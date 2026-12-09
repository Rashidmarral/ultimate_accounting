import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { api } from '../api.js';
import { careers, legal } from '../content.js';
import { trackEvent } from '../consent.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Careers() {
  const { t } = useLang();
  const u = careers.ui;
  const jobs = careers.openings.filter((o) => t(o.t));
  const empty = { name: '', phone: '', email: '', position: '', experience: '', city: '', message: '', website: '' };
  const [f, setF] = useState(empty);
  const [cv, setCv] = useState(null);
  const [st, setSt] = useState({ s: 'idle', msg: '' });
  const fileRef = useRef(null);
  const formRef = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const apply = (job) => { setF((x) => ({ ...x, position: t(job.t) })); formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  const submit = async (e) => {
    e.preventDefault();
    if (cv && cv.size > 5 * 1024 * 1024) { setSt({ s: 'err', msg: t({ en: 'The CV is larger than 5 MB.', ar: 'حجم السيرة الذاتية أكبر من 5 ميجا.' }) }); return; }
    setSt({ s: 'sending', msg: '' });
    const fd = new FormData();
    Object.entries({ ...f, position: f.position || t(u.general) }).forEach(([k, v]) => fd.append(k, v));
    if (cv) fd.append('cv', cv);
    try {
      const r = await api('/careers', { method: 'POST', form: fd });
      trackEvent('generate_lead', { form: 'career' });
      setSt({ s: 'ok', msg: '', ref: r?.ref }); setF(empty); setCv(null); if (fileRef.current) fileRef.current.value = '';
    } catch (err) { setSt({ s: 'err', msg: err.message }); }
  };

  return (
    <>
      <PageHero data={careers.title} sub={careers.sub} />
      <section className="section">
        <div className="container">
          <Reveal><p className="careers-intro">{t(careers.intro)}</p></Reveal>
          {careers.why.some((w) => t(w.t)) && (
            <div className="careers-why">
              {careers.why.filter((w) => t(w.t)).map((w, i) => (
                <Reveal key={i} delay={i * 70} className="cw"><span className="ci"><Icon name={w.icon || 'check'} size={22} /></span><h4>{t(w.t)}</h4><p>{t(w.d)}</p></Reveal>
              ))}
            </div>
          )}
          <h2 className="careers-h">{t(careers.openingsTitle)}</h2>
          {jobs.length === 0 ? <div className="careers-none"><Icon name="team" size={28} /><p>{t(u.none)}</p></div> : (
            <div className="jobs">
              {jobs.map((j, i) => (
                <Reveal key={i} delay={(i % 3) * 70} className="job">
                  <div className="job-top"><h3>{t(j.t)}</h3><div className="job-tags">{t(j.loc) && <span><Icon name="pin" size={14} /> {t(j.loc)}</span>}{t(j.type) && <span><Icon name="clock" size={14} /> {t(j.type)}</span>}</div></div>
                  <p>{t(j.d)}</p>
                  {j.req.some((r) => t(r)) && <><b className="job-rq">{t(u.req)}</b><ul>{j.req.filter((r) => t(r)).map((r, k) => <li key={k}>{t(r)}</li>)}</ul></>}
                  <button type="button" className="btn btn-red" onClick={() => apply(j)}>{t(u.apply)} <Icon name="arrow" size={18} className="flip" /></button>
                </Reveal>
              ))}
            </div>
          )}

          <div ref={formRef} className="careers-form contact-form">
            <h3>{t(u.formTitle)}</h3>
            {st.s === 'ok' ? (
              <div className="form-ok"><Icon name="check" size={34} /><b>{t(u.okTitle)}</b><p>{t(u.okText)}</p>{st.ref && <p className="ref-line">{t({ en: 'Reference', ar: 'رقم المرجع' })}: <b dir="ltr">{st.ref}</b></p>}<button className="btn btn-navy" onClick={() => setSt({ s: 'idle', msg: '' })}>{t({ en: 'Send another', ar: 'إرسال طلب آخر' })}</button></div>
            ) : (
              <form onSubmit={submit}>
                <div className="two">
                  <input required placeholder={t(u.name)} value={f.name} onChange={set('name')} maxLength={150} />
                  <input required type="tel" placeholder={t(u.phone)} value={f.phone} onChange={set('phone')} maxLength={40} />
                </div>
                <div className="two">
                  <input type="email" placeholder={t(u.email)} value={f.email} onChange={set('email')} />
                  <select required value={f.position} onChange={set('position')}>
                    <option value="" disabled>{t(u.position)}</option>
                    {jobs.map((j, i) => <option key={i} value={t(j.t)}>{t(j.t)}</option>)}
                    <option value={t(u.general)}>{t(u.general)}</option>
                  </select>
                </div>
                <div className="two">
                  <input placeholder={t(u.exp)} value={f.experience} onChange={set('experience')} maxLength={60} />
                  <input placeholder={t(u.city)} value={f.city} onChange={set('city')} maxLength={80} />
                </div>
                <textarea rows="4" placeholder={t(u.msg)} value={f.message} onChange={set('message')} maxLength={3000} />
                <label className="file-in"><span>{t(u.cv)}</span><input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={(e) => setCv(e.target.files[0] || null)} /></label>
                <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
                <p className="consent">{t(legal.ui.agree)} <Link to="/privacy">{t(legal.ui.privacy)}</Link>.</p>
                {st.s === 'err' && <p className="form-err">{st.msg}</p>}
                <button className="btn btn-red" type="submit" disabled={st.s === 'sending'}>{t(u.send)} <Icon name="arrow" size={18} className="flip" /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
