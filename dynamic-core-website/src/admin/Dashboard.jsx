import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { TABS } from './tabs.js';
import Icon from '../components/Icon.jsx';
import { hasTracking } from '../consent.js';

export default function Dashboard({ role = 'admin' }) {
  const canEdit = role !== 'sales';
  const [s, setS] = useState(null);
  useEffect(() => { api('/admin/stats', { auth: true }).then(setS).catch(() => {}); }, []);
  return (
    <>
      <h1 className="adm-h1">Welcome back 👋</h1>
      <p className="adm-sub">Everything on the website can be edited from here – changes go live as soon as you press Save.</p>
      <div className="adm-stats">
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.unread : '–'}</b><span>Unread messages</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.messages : '–'}</b><span>Total messages</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.quotes : '–'}</b><span>Quote requests</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.careers : '–'}</b><span>Job applications</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.last7 : '–'}</b><span>Last 7 days</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.won : '–'}</b><span>Won jobs</span></Link>
        <Link to="/admin/gallery" className="stat-card"><b>{s ? s.photos : '–'}</b><span>Gallery photos</span></Link>
      </div>
      {s && s.recent.length > 0 && (
        <div className="adm-card recent"><h2 className="adm-h2">Latest messages</h2>
          {s.recent.map((m) => <Link key={m.id} to="/admin/messages" className={m.read_at ? '' : 'unread'}><b>{m.name}</b><span>{m.type} · {m.ref}</span><time>{new Date(m.created_at).toLocaleDateString()}</time></Link>)}
        </div>
      )}
      {canEdit && (
        <div className={`adm-card setup ${hasTracking() ? 'good' : ''}`}>
          <b>{hasTracking() ? '✓ Analytics is set up' : 'Analytics is not set up yet'}</b>
          {hasTracking() ? <p>Visitors who accept cookies are counted in your analytics account.</p> : (
            <ol>
              <li>Create a free Google Analytics account at analytics.google.com and add a "web data stream" for your website address.</li>
              <li>Copy the <b>Measurement ID</b> (looks like <code>G-ABC123XYZ9</code>).</li>
              <li>Paste it in <Link to="/admin/content/seo">SEO / Google</Link> → Tracking → ga4, then Save. The cookie banner turns on automatically.</li>
            </ol>
          )}
        </div>
      )}
      {canEdit && <h2 className="adm-h2">Edit your website</h2>}
      {canEdit && <div className="adm-tiles">
        {TABS.map((t) => (
          <Link key={t.id} to={`/admin/content/${t.id}`} className="tile">
            <Icon name={t.icon} size={26} /><b>{t.label}</b><small>{t.hint}</small>
          </Link>
        ))}
        <Link to="/admin/gallery" className="tile"><Icon name="image" size={26} /><b>Photo Gallery</b><small>Upload, caption, reorder and hide project photos.</small></Link>
      </div>}
    </>
  );
}
