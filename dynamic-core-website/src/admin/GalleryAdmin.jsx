import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { bundledGallery } from '../gallery.js';

const CATS = ['roads', 'sidewalks', 'industrial', 'equipment', 'team', 'other'];

export default function GalleryAdmin() {
  const [items, setItems] = useState(null);
  const [cat, setCat] = useState('roads');
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const file = useRef(null);

  const load = () => api('/admin/gallery', { auth: true }).then(setItems).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const upload = async (files) => {
    if (!files.length) return;
    setBusy(`Uploading ${files.length} photo(s)…`); setErr('');
    try {
      const fd = new FormData();
      [...files].forEach((f) => fd.append('images[]', f));
      fd.append('category', cat);
      await api('/admin/gallery', { method: 'POST', form: fd, auth: true, timeout: 300000 });
      await load();
    } catch (e) { setErr(e.message); }
    setBusy('');
  };

  const patch = async (it, data) => {
    setItems((l) => l.map((x) => (x.id === it.id ? { ...x, ...data, caption: data.caption_en !== undefined || data.caption_ar !== undefined ? { en: data.caption_en ?? x.caption.en, ar: data.caption_ar ?? x.caption.ar } : x.caption } : x)));
    try { await api(`/admin/gallery/${it.id}`, { method: 'PUT', json: data, auth: true }); } catch (e) { setErr(e.message); load(); }
  };

  const move = async (i, d) => {
    const j = i + d; if (j < 0 || j >= items.length) return;
    const a = [...items]; [a[i], a[j]] = [a[j], a[i]]; setItems(a);
    try { await api('/admin/gallery/reorder', { method: 'POST', json: { order: a.map((x) => x.id) }, auth: true }); } catch (e) { setErr(e.message); }
  };

  const remove = async (it) => {
    if (!confirm('Delete this photo permanently?')) return;
    await api(`/admin/gallery/${it.id}`, { method: 'DELETE', auth: true });
    setItems((l) => l.filter((x) => x.id !== it.id));
  };

  // Copies the starter photos shipped with the website into the managed gallery.
  const importStarter = async () => {
    if (!confirm(`Import the ${bundledGallery.length} starter photos into your gallery?`)) return;
    setErr('');
    for (let i = 0; i < bundledGallery.length; i++) {
      const g = bundledGallery[i];
      setBusy(`Importing ${i + 1} / ${bundledGallery.length}…`);
      try {
        const blob = await (await fetch(g.src)).blob();
        const fd = new FormData();
        fd.append('images[]', new File([blob], `${g.name}.jpg`, { type: blob.type || 'image/jpeg' }));
        fd.append('category', g.cat);
        const [created] = await api('/admin/gallery', { method: 'POST', form: fd, auth: true, timeout: 120000 });
        if (g.caption) await api(`/admin/gallery/${created.id}`, { method: 'PUT', json: { caption_en: g.caption.en, caption_ar: g.caption.ar }, auth: true });
      } catch (e) { setErr(e.message); break; }
    }
    setBusy(''); load();
  };

  return (
    <>
      <div className="adm-savebar">
        <div><h1 className="adm-h1">Photo Gallery</h1><p className="adm-sub">Photos shown on the Projects page. Add captions in English and Arabic, reorder, or hide any photo.</p></div>
      </div>

      <div className="upload-box"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files); }}>
        <div>
          <b>Add photos</b>
          <small>Drag & drop here, or choose files. JPG / PNG / WEBP – large photos are resized automatically.</small>
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="adm-btn primary" onClick={() => file.current.click()} disabled={!!busy}>Choose photos</button>
        <input ref={file} type="file" multiple hidden accept="image/*" onChange={(e) => { upload(e.target.files); e.target.value = ''; }} />
      </div>
      {busy && <div className="adm-info">{busy}</div>}
      {err && <div className="adm-err">{err}</div>}

      {items && items.length === 0 && !busy && (
        <div className="empty-box">
          <p>Your managed gallery is empty, so the website currently shows the {bundledGallery.length} starter photos.<br />Import them to edit captions, reorder or delete them – or just upload your own.</p>
          <button className="adm-btn" onClick={importStarter}>Import starter photos</button>
        </div>
      )}

      <div className="g-grid">
        {(items || []).map((it, i) => (
          <div key={it.id} className={`g-card ${it.published ? '' : 'off'}`}>
            <div className="g-img"><img src={it.url} alt="" loading="lazy" />{!it.published && <span className="g-hid">Hidden</span>}</div>
            <div className="g-body">
              <select value={it.category} onChange={(e) => patch(it, { category: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
              <input placeholder="Caption (English)" defaultValue={it.caption.en} onBlur={(e) => e.target.value !== it.caption.en && patch(it, { caption_en: e.target.value })} />
              <input dir="rtl" placeholder="التعليق (عربي)" defaultValue={it.caption.ar} onBlur={(e) => e.target.value !== it.caption.ar && patch(it, { caption_ar: e.target.value })} />
              <div className="g-act">
                <button title="Move earlier" onClick={() => move(i, -1)}>←</button>
                <button title="Move later" onClick={() => move(i, 1)}>→</button>
                <button onClick={() => patch(it, { published: !it.published })}>{it.published ? 'Hide' : 'Show'}</button>
                <button className="del" onClick={() => remove(it)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
