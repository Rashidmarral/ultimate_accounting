import { useEffect, useState } from 'react';
import { api } from '../api.js';

const ROLES = { admin: 'Administrator – everything, including team and backups', editor: 'Editor – website content, gallery and inbox', sales: 'Sales – inbox only (quotes, messages, CVs)' };

export default function Users({ me }) {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ name: '', email: '', password: '', role: 'sales' });
  const [msg, setMsg] = useState({ s: '', m: '' });
  const load = () => api('/admin/users', { auth: true }).then(setList).catch((e) => setMsg({ s: 'err', m: e.message }));
  useEffect(() => { load(); }, []);
  const ok = (m) => setMsg({ s: 'ok', m });
  const fail = (e) => setMsg({ s: 'err', m: e.message });

  const add = async (e) => {
    e.preventDefault();
    try { await api('/admin/users', { method: 'POST', json: f, auth: true }); setF({ name: '', email: '', password: '', role: 'sales' }); ok('User added. Share the password with them securely.'); load(); } catch (x) { fail(x); }
  };
  const patch = async (u, body, done) => { try { await api(`/admin/users/${u.id}`, { method: 'PATCH', json: body, auth: true }); ok(done); load(); } catch (x) { fail(x); } };
  const resetPw = (u) => { const p = prompt(`New password for ${u.email} (min 8 characters):`); if (p) patch(u, { password: p }, 'Password changed. They were signed out.'); };
  const del = async (u) => { if (!confirm(`Delete ${u.email}?`)) return; try { await api(`/admin/users/${u.id}`, { method: 'DELETE', auth: true }); ok('User deleted.'); load(); } catch (x) { fail(x); } };

  return (
    <>
      <div className="adm-savebar"><div><h1 className="adm-h1">Team & roles</h1><p className="adm-sub">Give each person their own login with only the access they need.</p></div></div>
      {msg.m && <div className={msg.s === 'ok' ? 'adm-info' : 'adm-err'}>{msg.m}</div>}
      <div className="adm-card">
        <table className="q-table user-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr></thead><tbody>
          {list.map((u) => {
            const self = u.id === me?.id;
            return (
              <tr key={u.id} className={u.active ? '' : 'off'}>
                <td>{u.name}{self && <em className="st-badge"> you</em>}</td>
                <td>{u.email}</td>
                <td><select value={u.role} disabled={self} onChange={(e) => patch(u, { role: e.target.value }, 'Role changed. They were signed out.')}>{Object.keys(ROLES).map((r) => <option key={r}>{r}</option>)}</select></td>
                <td>{u.active ? 'Active' : 'Disabled'}</td>
                <td className="u-act">
                  {!self && <button className="adm-btn" onClick={() => patch(u, { active: !u.active }, u.active ? 'User disabled.' : 'User enabled.')}>{u.active ? 'Disable' : 'Enable'}</button>}
                  <button className="adm-btn" onClick={() => resetPw(u)}>Reset password</button>
                  {!self && <button className="adm-btn ghost danger" onClick={() => del(u)}>Delete</button>}
                </td>
              </tr>
            );
          })}
        </tbody></table>
      </div>
      <h2 className="adm-h2" style={{ marginTop: 28 }}>Add a team member</h2>
      <form className="adm-card narrow" onSubmit={add}>
        <div className="f"><label>Full name</label><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div className="f"><label>Email (their login)</label><input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div className="f"><label>Temporary password (min 8)</label><input required minLength={8} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        <div className="f"><label>Role</label><select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}>{Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <button className="adm-btn primary">Add user</button>
      </form>
    </>
  );
}
