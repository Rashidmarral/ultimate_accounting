import { useRef, useState } from 'react';
import { api } from '../api.js';
import { gallery } from '../gallery.js';

const isVideo = (u) => /\.(mp4|webm)(\?|$)/i.test(u || '');

// URL field with upload + "pick from gallery"
export default function MediaField({ value, onChange }) {
  const file = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [pick, setPick] = useState(false);

  const upload = async (f) => {
    if (!f) return;
    setBusy(true); setErr('');
    try {
      const fd = new FormData(); fd.append('file', f);
      const r = await api('/admin/upload', { method: 'POST', form: fd, auth: true, timeout: 180000 });
      onChange(r.url);
    } catch (e) { setErr(e.message); }
    setBusy(false);
  };

  return (
    <div className="media">
      <div className="media-prev">
        {value ? (isVideo(value) ? <video src={value} muted /> : <img src={value} alt="" />) : <span>No file</span>}
      </div>
      <div className="media-ctl">
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/… or https://…" />
        <div className="media-btns">
          <button type="button" className="adm-btn" onClick={() => file.current.click()} disabled={busy}>{busy ? 'Uploading…' : 'Upload'}</button>
          <button type="button" className="adm-btn" onClick={() => setPick(true)}>Pick from gallery</button>
          {value && <button type="button" className="adm-btn ghost" onClick={() => onChange('')}>Clear</button>}
        </div>
        {err && <div className="adm-err">{err}</div>}
        <input ref={file} type="file" hidden accept="image/*,video/mp4,video/webm" onChange={(e) => { upload(e.target.files[0]); e.target.value = ''; }} />
      </div>
      {pick && (
        <div className="adm-modal" onClick={() => setPick(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <header><b>Choose a photo</b><button className="adm-btn ghost" onClick={() => setPick(false)}>Close</button></header>
            <div className="pick-grid">
              {gallery.map((g) => <button type="button" key={g.id} onClick={() => { onChange(g.src); setPick(false); }}><img src={g.src} alt="" loading="lazy" /></button>)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
