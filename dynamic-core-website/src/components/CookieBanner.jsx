import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { tracking, legal } from '../content.js';
import { getConsent, setConsent, hasTracking, loadAnalytics } from '../consent.js';

// Only appears when analytics IDs are configured in the admin panel and the visitor has not chosen yet.
export default function CookieBanner() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!hasTracking()) return;
    loadAnalytics();
    if (!getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('dc-cookie-settings', reopen);
    return () => window.removeEventListener('dc-cookie-settings', reopen);
  }, []);
  if (!open) return null;
  const choose = (v) => { setConsent(v); setOpen(false); };
  return (
    <div className="cookie" role="dialog" aria-label={t(tracking.ui.title)}>
      <div className="cookie-ic" aria-hidden="true">🍪</div>
      <div className="cookie-txt">
        <b>{t(tracking.ui.title)}</b>
        <p>{t(tracking.ui.text)} <Link to="/privacy">{t(legal.ui.privacy)}</Link></p>
      </div>
      <div className="cookie-btns">
        <button className="btn btn-ghost-dark" onClick={() => choose(false)}>{t(tracking.ui.reject)}</button>
        <button className="btn btn-red" onClick={() => choose(true)}>{t(tracking.ui.accept)}</button>
      </div>
    </div>
  );
}
