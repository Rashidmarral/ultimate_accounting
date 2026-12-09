import { useState } from 'react';
import { api, getToken } from '../api.js';

export default function Account({ isAdmin = true }) {
  const [f, setF] = useState({ current: '', password: '', password_confirmation: '' });
  const [st, setSt] = useState({ s: '', m: '' });
  const submit = async (e) => {
    e.preventDefault();
    setSt({ s: '', m: '' });
    try { await api('/admin/password', { method: 'POST', json: f, auth: true }); setSt({ s: 'ok', m: 'Password changed.' }); setF({ current: '', password: '', password_confirmation: '' }); }
    catch (x) { setSt({ s: 'err', m: x.message }); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const [bk, setBk] = useState('');
  const backup = async () => {
    const r = await fetch('/api/admin/content/export', { headers: { Authorization: `Bearer ${getToken()}` } });
    if (!r.ok) { setBk('Backup failed.'); return; }
    const url = URL.createObjectURL(await r.blob());
    const a = document.createElement('a'); a.href = url; a.download = `dynamic-core-content-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const restore = async (e) => {
    const file = e.target.files[0]; e.target.value = '';
    if (!file || !confirm('Replace ALL website content with this backup? Current content will be overwritten.')) return;
    const fd = new FormData(); fd.append('file', file);
    try { await api('/admin/content/import', { method: 'POST', form: fd, auth: true }); setBk('Restored. Reload the website to see it.'); }
    catch (x) { setBk(x.message); }
  };
  return (
    <>
      <div className="adm-savebar"><div><h1 className="adm-h1">Change password</h1><p className="adm-sub">Use at least 8 characters.</p></div></div>
      <form className="adm-card narrow" onSubmit={submit}>
        <div className="f"><label>Current password</label><input type="password" required value={f.current} onChange={set('current')} /></div>
        <div className="f"><label>New password</label><input type="password" required minLength={8} value={f.password} onChange={set('password')} /></div>
        <div className="f"><label>Repeat new password</label><input type="password" required value={f.password_confirmation} onChange={set('password_confirmation')} /></div>
        {st.m && <div className={st.s === 'ok' ? 'adm-info' : 'adm-err'}>{st.m}</div>}
        <button className="adm-btn primary">Update password</button>
      </form>
      {isAdmin && <>
      <div className="adm-savebar" style={{ marginTop: 30 }}><div><h1 className="adm-h1">Backup & restore</h1><p className="adm-sub">Download all website texts and settings as one file, and restore them later. Photos and uploads are kept on the server and are not inside this file.</p></div></div>
      <div className="adm-card narrow">
        <div className="msg-act"><button className="adm-btn primary" onClick={backup}>⬇ Download content backup</button>
          <label className="adm-btn">⬆ Restore from backup<input type="file" accept=".json,application/json" hidden onChange={restore} /></label></div>
        {bk && <div className="adm-info">{bk}</div>}
      </div>
      </>}
    </>
  );
}
