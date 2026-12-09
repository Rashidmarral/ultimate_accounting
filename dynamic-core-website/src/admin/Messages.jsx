import { useCallback, useEffect, useState } from 'react';
import { api, getToken } from '../api.js';

const STATUSES = ['new', 'contacted', 'quoted', 'won', 'lost'];
const TYPES = { '': 'All', quote: 'Quotes', career: 'Careers', review: 'Reviews', contact: 'Contact' };
const dl = async (path, name) => {
  const r = await fetch(`/api${path}`, { headers: { Authorization: `Bearer ${getToken()}` } });
  if (!r.ok) { alert('Download failed'); return; }
  const url = URL.createObjectURL(await r.blob());
  const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
};

export default function Messages({ onChange, canPublish }) {
  const [rows, setRows] = useState(null);
  const [meta, setMeta] = useState({ total: 0, last_page: 1 });
  const [f, setF] = useState({ type: '', status: '', q: '', unread: false, page: 1 });
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState('');

  const qs = () => { const u = new URLSearchParams(); if (f.type) u.set('type', f.type); if (f.status) u.set('status', f.status); if (f.q) u.set('q', f.q); if (f.unread) u.set('unread', 1); return u.toString(); };
  const load = useCallback(() => {
    api(`/admin/messages?${qs()}${f.page > 1 ? `&page=${f.page}` : ''}`, { auth: true })
      .then((r) => { setRows(r.data); setMeta(r); }).catch((e) => setErr(e.message));
    api('/admin/stats', { auth: true }).then((s) => onChange?.(s.unread)).catch(() => {});
  }, [f]); // eslint-disable-line
  useEffect(() => { const id = setTimeout(load, f.q ? 300 : 0); return () => clearTimeout(id); }, [load]);

  const set = (k, v) => setF((x) => ({ ...x, [k]: v, page: k === 'page' ? v : 1 }));
  const patch = async (m, body) => {
    const r = await api(`/admin/messages/${m.id}`, { method: 'PATCH', json: body, auth: true });
    setRows((l) => l.map((x) => (x.id === m.id ? { ...x, ...r } : x)));
    api('/admin/stats', { auth: true }).then((s) => onChange?.(s.unread)).catch(() => {});
  };
  const publish = async (m) => {
    if (!confirm('Show this review on the website as a testimonial? You can edit or remove it later under Trust & Certificates.')) return;
    try { const r = await api(`/admin/messages/${m.id}/testimonial`, { method: 'POST', auth: true }); setRows((l) => l.map((x) => (x.id === m.id ? { ...x, ...r } : x))); alert('Published. It now appears on the website.'); }
    catch (e) { alert(e.message); }
  };
  const remove = async (m) => {
    if (!confirm('Delete this message?')) return;
    await api(`/admin/messages/${m.id}`, { method: 'DELETE', auth: true });
    load();
  };
  const toggle = (m) => { setOpen(open === m.id ? null : m.id); if (!m.read_at) patch(m, { read: true }); };

  return (
    <>
      <div className="adm-savebar">
        <div><h1 className="adm-h1">Messages</h1><p className="adm-sub">Contact enquiries, quote requests and job applications · {meta.total} found.</p></div>
        <button className="adm-btn" onClick={() => dl(`/admin/messages/export?${qs()}`, 'messages.csv')}>⬇ Export CSV</button>
      </div>
      <div className="msg-filters">
        <input type="search" placeholder="Search name, phone, email, ref…" value={f.q} onChange={(e) => set('q', e.target.value)} />
        <div className="seg">{Object.entries(TYPES).map(([k, v]) => <button key={k} className={f.type === k ? 'on' : ''} onClick={() => set('type', k)}>{v}</button>)}</div>
        <select value={f.status} onChange={(e) => set('status', e.target.value)}><option value="">Any status</option>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
        <label className="chk"><input type="checkbox" checked={f.unread} onChange={(e) => set('unread', e.target.checked)} /> Unread only</label>
      </div>
      {err && <div className="adm-err">{err}</div>}
      {rows && rows.length === 0 && <div className="empty-box"><p>No messages match.</p></div>}
      <div className="msg-list">
        {(rows || []).map((m) => (
          <div key={m.id} className={`msg-item ${m.read_at ? '' : 'unread'} ${open === m.id ? 'open' : ''}`}>
            <button className="msg-head" onClick={() => toggle(m)}>
              <b>{m.type === 'quote' && <em className="q-badge">QUOTE</em>}{m.type === 'career' && <em className="q-badge career">CAREER</em>}{m.type === 'review' && <em className="q-badge review">REVIEW</em>}{m.name}{m.status !== 'new' && <em className={`st-badge st-${m.status}`}>{m.status}</em>}</b>
              <span>{(m.message || (m.details && Object.values(m.details).flat().join(' · ')) || '').slice(0, 90)}</span>
              <time>{new Date(m.created_at).toLocaleString()}</time>
            </button>
            {open === m.id && (
              <div className="msg-body">
                {m.ref && <p className="muted">Ref: <strong>{m.ref}</strong></p>}
                {m.company && <p><strong>{m.company}</strong></p>}
                {m.details && (
                  <table className="q-table"><tbody>
                    {Object.entries(m.details).map(([k, v]) => <tr key={k}><th>{k}</th><td>{Array.isArray(v) ? v.join(', ') : String(v)}</td></tr>)}
                  </tbody></table>
                )}
                {m.message && <p>{m.message}</p>}
                <div className="msg-meta">
                  {m.email && <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.ref || 'your request'))}`}>✉ {m.email}</a>}
                  {m.phone && <a href={`tel:${m.phone}`}>☎ {m.phone}</a>}
                  {m.phone && <a href={`https://wa.me/${m.phone.replace(/\D/g, '').replace(/^0/, '966')}`} target="_blank" rel="noreferrer">WhatsApp</a>}
                </div>
                <div className="msg-crm">
                  <label>Status <select value={m.status} onChange={(e) => patch(m, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
                  <label className="grow">Internal notes (never shown to the visitor)
                    <textarea rows="2" defaultValue={m.notes || ''} onBlur={(e) => e.target.value !== (m.notes || '') && patch(m, { notes: e.target.value })} /></label>
                </div>
                <div className="msg-act">
                  {m.type === 'review' && canPublish && m.details?.Published !== 'yes' && <button className="adm-btn primary" onClick={() => publish(m)}>★ Publish as testimonial</button>}
                  {m.type === 'review' && m.details?.Published === 'yes' && <span className="muted">Published on website</span>}
                  {m.has_attachment && <button className="adm-btn" onClick={() => dl(`/admin/messages/${m.id}/cv`, `CV-${m.name.replace(/[^\w]+/g, '_')}`)}>⬇ Download CV</button>}
                  <button className="adm-btn" onClick={() => patch(m, { read: !m.read_at })}>{m.read_at ? 'Mark unread' : 'Mark read'}</button>
                  <button className="adm-btn ghost danger" onClick={() => remove(m)}>Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {meta.last_page > 1 && (
        <div className="pager">
          <button className="adm-btn" disabled={f.page <= 1} onClick={() => set('page', f.page - 1)}>← Prev</button>
          <span>Page {f.page} / {meta.last_page}</span>
          <button className="adm-btn" disabled={f.page >= meta.last_page} onClick={() => set('page', f.page + 1)}>Next →</button>
        </div>
      )}
    </>
  );
}
