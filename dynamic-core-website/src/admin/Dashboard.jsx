import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { TABS } from './tabs.js';
import Icon from '../components/Icon.jsx';

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api('/admin/stats', { auth: true }).then(setS).catch(() => {}); }, []);
  return (
    <>
      <h1 className="adm-h1">Welcome back 👋</h1>
      <p className="adm-sub">Everything on the website can be edited from here – changes go live as soon as you press Save.</p>
      <div className="adm-stats">
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.unread : '–'}</b><span>Unread messages</span></Link>
        <Link to="/admin/messages" className="stat-card"><b>{s ? s.messages : '–'}</b><span>Total messages</span></Link>
        <Link to="/admin/gallery" className="stat-card"><b>{s ? s.photos : '–'}</b><span>Gallery photos</span></Link>
      </div>
      <h2 className="adm-h2">Edit your website</h2>
      <div className="adm-tiles">
        {TABS.map((t) => (
          <Link key={t.id} to={`/admin/content/${t.id}`} className="tile">
            <Icon name={t.icon} size={26} /><b>{t.label}</b><small>{t.hint}</small>
          </Link>
        ))}
        <Link to="/admin/gallery" className="tile"><Icon name="image" size={26} /><b>Photo Gallery</b><small>Upload, caption, reorder and hide project photos.</small></Link>
      </div>
    </>
  );
}
