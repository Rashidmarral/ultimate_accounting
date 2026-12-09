import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, Navigate, Link } from 'react-router-dom';
import { api, getToken, setToken } from '../api.js';
import Icon from '../components/Icon.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import ContentEditor from './ContentEditor.jsx';
import GalleryAdmin from './GalleryAdmin.jsx';
import Messages from './Messages.jsx';
import Account from './Account.jsx';
import Users from './Users.jsx';
import { TABS } from './tabs.js';
import './admin.css';

export default function AdminApp() {
  const [authed, setAuthed] = useState(!!getToken());
  const [me, setMe] = useState(null);
  const [unread, setUnread] = useState(0);
  const [nav, setNav] = useState(false);

  useEffect(() => {
    document.title = 'Admin · Dynamic Core';
    const meta = document.createElement('meta');
    meta.name = 'robots'; meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    const out = () => setAuthed(false);
    window.addEventListener('dc-logout', out);
    return () => { meta.remove(); window.removeEventListener('dc-logout', out); };
  }, []);

  useEffect(() => {
    if (!authed) return;
    api('/admin/me', { auth: true }).then(setMe).catch(() => {});
    api('/admin/stats', { auth: true }).then((s) => setUnread(s.unread)).catch(() => {});
  }, [authed]);

  if (!authed) return <Login onLogin={(t) => { setToken(t); setAuthed(true); }} />;

  const role = me?.role || 'admin';
  const isAdmin = role === 'admin';
  const canEdit = role === 'admin' || role === 'editor';
  const logout = async () => { try { await api('/admin/logout', { method: 'POST', auth: true }); } catch {} setToken(null); setAuthed(false); };

  return (
    <div className="adm" dir="ltr" lang="en">
      <aside className={`adm-side ${nav ? 'open' : ''}`} onClick={() => setNav(false)}>
        <div className="adm-brand"><img src="/images/logo.webp" alt="" /><div><b>Dynamic Core</b><small>Website Admin</small></div></div>
        <nav>
          <NavLink to="/admin" end><Icon name="gear" size={18} /> Dashboard</NavLink>
          {canEdit && <><div className="adm-group">Content</div>
          {TABS.map((t) => <NavLink key={t.id} to={`/admin/content/${t.id}`}><Icon name={t.icon} size={18} /> {t.label}</NavLink>)}</>}
          <div className="adm-group">{canEdit ? 'Media & Inbox' : 'Inbox'}</div>
          {canEdit && <NavLink to="/admin/gallery"><Icon name="image" size={18} /> Photo Gallery</NavLink>}
          <NavLink to="/admin/messages"><Icon name="mail" size={18} /> Messages {unread > 0 && <span className="badge">{unread}</span>}</NavLink>
          <div className="adm-group">Account</div>
          {isAdmin && <NavLink to="/admin/users"><Icon name="team" size={18} /> Team & roles</NavLink>}
          <NavLink to="/admin/account"><Icon name="shield" size={18} /> {isAdmin ? 'Password & Backup' : 'Password'}</NavLink>
        </nav>
        <div className="adm-foot">
          <Link to="/" target="_blank" className="adm-view"><Icon name="globe" size={16} /> View website</Link>
          <button onClick={logout}>Sign out{me ? ` (${me.name})` : ''}</button>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-top"><button className="adm-burger" onClick={() => setNav(true)}><Icon name="menu" /></button><span>Dynamic Core · Admin Panel{me ? ` · ${role}` : ''}</span></header>
        <div className="adm-body">
          <Routes>
            <Route path="/admin" element={<Dashboard role={role} />} />
            {canEdit && <Route path="/admin/content/:tab" element={<ContentEditor />} />}
            {canEdit && <Route path="/admin/gallery" element={<GalleryAdmin />} />}
            <Route path="/admin/messages" element={<Messages onChange={setUnread} canPublish={canEdit} />} />
            {isAdmin && <Route path="/admin/users" element={<Users me={me} />} />}
            <Route path="/admin/account" element={<Account isAdmin={isAdmin} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
