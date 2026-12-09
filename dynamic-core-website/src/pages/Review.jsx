import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { api } from '../api.js';
import { reviews as R, legal } from '../content.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

// Clients send feedback here; the team approves it in the admin before it is published as a testimonial.
export default function Review() {
  const { t } = useLang();
  const U = R.ui;
  const empty = { name: '', company: '', role: '', rating: 0, message: '', consent: false, website: '' };
  const [f, setF] = useState(empty);
  const [st, setSt] = useState({ s: 'idle', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!f.rating) { setSt({ s: 'err', msg: t({ en: 'Please choose a rating.', ar: 'الرجاء اختيار التقييم.' }) }); return; }
    setSt({ s: 'sending', msg: '' });
    try { const r = await api('/reviews', { method: 'POST', json: f }); setSt({ s: 'ok', msg: '', ref: r?.ref }); setF(empty); }
    catch (err) { setSt({ s: 'err', msg: err.message }); }
  };
  return (
    <>
      <PageHero data={R.title} sub={R.sub} />
      <section className="section">
        <div className="container">
          <Reveal><p className="careers-intro">{t(R.intro)}</p></Reveal>
          <div className="careers-form contact-form">
            {st.s === 'ok' ? (
              <div className="form-ok"><Icon name="check" size={34} /><b>{t(U.okTitle)}</b><p>{t(U.okText)}</p>{st.ref && <p className="ref-line">{t({ en: 'Reference', ar: 'رقم المرجع' })}: <b dir="ltr">{st.ref}</b></p>}</div>
            ) : (
              <form onSubmit={submit}>
                <div className="two">
                  <input required placeholder={t(U.name)} value={f.name} onChange={set('name')} maxLength={120} />
                  <input placeholder={t(U.company)} value={f.company} onChange={set('company')} maxLength={150} />
                </div>
                <input placeholder={t(U.role)} value={f.role} onChange={set('role')} maxLength={120} />
                <div className="stars" role="radiogroup" aria-label={t(U.rating)}>
                  <span>{t(U.rating)}</span>
                  {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={f.rating === n} aria-label={`${n}/5`} className={n <= f.rating ? 'on' : ''} onClick={() => setF({ ...f, rating: n })}>★</button>)}
                </div>
                <textarea required minLength={10} rows="5" placeholder={t(U.msg)} value={f.message} onChange={set('message')} maxLength={1200} />
                <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
                <label className="agree"><input type="checkbox" required checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} /> <span>{t(U.consent)}</span></label>
                <p className="consent">{t(legal.ui.agree)} <Link to="/privacy">{t(legal.ui.privacy)}</Link>.</p>
                {st.s === 'err' && <p className="form-err">{st.msg}</p>}
                <button className="btn btn-red" type="submit" disabled={st.s === 'sending'}>{t(U.send)} <Icon name="arrow" size={18} className="flip" /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
