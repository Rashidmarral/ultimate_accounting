import { useState } from 'react';
import { api } from '../api.js';
import './admin.css';

export default function Login({ onLogin }) {
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr('');
    try { const r = await api('/admin/login', { method: 'POST', json: f }); onLogin(r.token); }
    catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="adm-login" dir="ltr" lang="en">
      <form onSubmit={submit}>
        <img src="/images/logo.webp" alt="Dynamic Core" />
        <h1>Admin Panel</h1>
        <p>Sign in to manage the website</p>
        <label>Email<input type="email" required autoFocus value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label>Password<input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {err && <div className="adm-err">{err}</div>}
        <button className="adm-btn primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/" className="adm-back">← Back to website</a>
      </form>
    </div>
  );
}
