import { useState } from 'react';
import { api } from '../api.js';

export default function Account() {
  const [f, setF] = useState({ current: '', password: '', password_confirmation: '' });
  const [st, setSt] = useState({ s: '', m: '' });
  const submit = async (e) => {
    e.preventDefault();
    setSt({ s: '', m: '' });
    try { await api('/admin/password', { method: 'POST', json: f, auth: true }); setSt({ s: 'ok', m: 'Password changed.' }); setF({ current: '', password: '', password_confirmation: '' }); }
    catch (x) { setSt({ s: 'err', m: x.message }); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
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
    </>
  );
}
