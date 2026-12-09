import { useEffect, useState } from 'react';
import { api, getToken } from '../api.js';

export default function Messages({ onChange }) {
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState('');

  const sync = (l) => { setList(l); onChange?.(l.filter((m) => !m.read_at).length); };
  useEffect(() => { api('/admin/messages', { auth: true }).then(sync).catch((e) => setErr(e.message)); }, []);

  const mark = async (m, read) => {
    const r = await api(`/admin/messages/${m.id}`, { method: 'PATCH', json: { read }, auth: true });
    sync(list.map((x) => (x.id === m.id ? r : x)));
  };
  const remove = async (m) => {
    if (!confirm('Delete this message?')) return;
    await api(`/admin/messages/${m.id}`, { method: 'DELETE', auth: true });
    sync(list.filter((x) => x.id !== m.id));
  };
  const dlCv = async (m) => {
    const r = await fetch(`/api/admin/messages/${m.id}/cv`, { headers: { Authorization: `Bearer ${getToken()}` } });
    if (!r.ok) { alert('CV not found'); return; }
    const url = URL.createObjectURL(await r.blob());
    const a = document.createElement('a'); a.href = url; a.download = `CV-${m.name.replace(/[^\w]+/g, '_')}`; a.click(); URL.revokeObjectURL(url);
  };
  const toggle = (m) => { setOpen(open === m.id ? null : m.id); if (!m.read_at) mark(m, true); };

  return (
    <>
      <div className="adm-savebar"><div><h1 className="adm-h1">Messages</h1><p className="adm-sub">Enquiries sent from the website contact form.</p></div></div>
      {err && <div className="adm-err">{err}</div>}
      {list && list.length === 0 && <div className="empty-box"><p>No messages yet.</p></div>}
      <div className="msg-list">
        {(list || []).map((m) => (
          <div key={m.id} className={`msg-item ${m.read_at ? '' : 'unread'} ${open === m.id ? 'open' : ''}`}>
            <button className="msg-head" onClick={() => toggle(m)}>
              <b>{m.type === 'quote' && <em className="q-badge">QUOTE</em>}{m.type === 'career' && <em className="q-badge career">CAREER</em>}{m.name}</b>
              <span>{(m.message || (m.details && Object.values(m.details).flat().join(' · ')) || '').slice(0, 90)}</span>
              <time>{new Date(m.created_at).toLocaleString()}</time>
            </button>
            {open === m.id && (
              <div className="msg-body">
                {m.company && <p><strong>{m.company}</strong></p>}
                {m.details && (
                  <table className="q-table"><tbody>
                    {Object.entries(m.details).map(([k, v]) => <tr key={k}><th>{k}</th><td>{Array.isArray(v) ? v.join(', ') : String(v)}</td></tr>)}
                  </tbody></table>
                )}
                {m.message && <p>{m.message}</p>}
                <div className="msg-meta">
                  {m.email && <a href={`mailto:${m.email}`}>✉ {m.email}</a>}
                  {m.phone && <a href={`tel:${m.phone}`}>☎ {m.phone}</a>}
                  {m.phone && <a href={`https://wa.me/${m.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
                </div>
                <div className="msg-act">
                  {m.has_attachment && <button className="adm-btn" onClick={() => dlCv(m)}>⬇ Download CV</button>}
                  <button className="adm-btn" onClick={() => mark(m, !m.read_at)}>{m.read_at ? 'Mark unread' : 'Mark read'}</button>
                  <button className="adm-btn ghost danger" onClick={() => remove(m)}>Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
