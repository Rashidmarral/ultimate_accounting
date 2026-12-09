import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { api } from '../api.js';
import { getDefaults, deepApply, applyContent, blank } from '../content.js';
import { iconNames } from '../components/Icon.jsx';
import MediaField from './MediaField.jsx';
import { TABS } from './tabs.js';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isBi = (v) => isObj(v) && Object.keys(v).length === 2 && 'en' in v && 'ar' in v && typeof v.en === 'string' && typeof v.ar === 'string';
const humanize = (k) => String(k).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, (c) => c.toUpperCase());
const MEDIA_KEYS = /^(img|image|poster|video|logo|vision2030|aboutImg|featured|photos|profileEn|profileAr)$/i;
const str = (x) => (typeof x === 'string' ? x : isBi(x) ? x.en : '');
const itemTitle = (it, i) => (isBi(it) ? it.en : isObj(it) ? str(it.t) || str(it.q) || str(it.title) || str(it.name) || str(it.label) || str(it.value) || str(it.loc) || str(it.grade) : '') || `Item ${i + 1}`;

function Text({ value, onChange, dir, long, ...rest }) {
  const big = long || (value || '').length > 70 || (value || '').includes('\n');
  return big
    ? <textarea dir={dir} rows={3} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
    : <input dir={dir} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

function Node({ k, value, onChange, depth = 0, parentKey }) {
  const label = humanize(k);

  if (isBi(value)) {
    const long = value.en.length > 70 || value.ar.length > 70 || value.en.includes('\n');
    return (
      <div className="f bi">
        <label>{label}</label>
        <div className="bi-row">
          <div><span>EN</span><Text long={long} value={value.en} onChange={(en) => onChange({ ...value, en })} /></div>
          <div><span>AR</span><Text long={long} dir="rtl" value={value.ar} onChange={(ar) => onChange({ ...value, ar })} /></div>
        </div>
      </div>
    );
  }

  if (Array.isArray(value)) {
    const set = (arr) => onChange(arr);
    const move = (i, d) => { const a = [...value]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; set(a); };
    const objects = value.some(isObj);
    return (
      <div className="f arr">
        <label>{label} <small>({value.length})</small></label>
        {value.map((it, i) => (
          <details className="arr-item" key={i} open={!objects}>
            <summary>
              <span className="arr-title">{objects ? itemTitle(it, i) : `#${i + 1}`}</span>
              <span className="arr-act" onClick={(e) => e.preventDefault()}>
                <button type="button" title="Move up" onClick={() => move(i, -1)}>↑</button>
                <button type="button" title="Move down" onClick={() => move(i, 1)}>↓</button>
                <button type="button" title="Duplicate" onClick={() => { const a = [...value]; a.splice(i + 1, 0, JSON.parse(JSON.stringify(it))); set(a); }}>⧉</button>
                <button type="button" title="Delete" className="del" onClick={() => { if (confirm('Delete this item?')) set(value.filter((_, x) => x !== i)); }}>✕</button>
              </span>
            </summary>
            <div className="arr-body">
              <Node k={`${label} ${i + 1}`} value={it} depth={depth + 1} parentKey={k} onChange={(nv) => set(value.map((x, xi) => (xi === i ? nv : x)))} />
            </div>
          </details>
        ))}
        <button type="button" className="adm-btn add" onClick={() => set([...value, objects ? blank(value[0]) : ''])}>+ Add {humanize(k).toLowerCase().replace(/s$/, '')}</button>
      </div>
    );
  }

  if (isObj(value)) {
    const entries = Object.entries(value);
    // Item objects (inside arrays) render flat; top-level groups get a heading
    return (
      <fieldset className={`grp d${Math.min(depth, 3)}`}>
        {depth > 0 && parentKey === undefined ? null : null}
        {depth === 0 || !/^.+ \d+$/.test(k) ? <legend>{label}</legend> : null}
        {entries.map(([ck, cv]) => <Node key={ck} k={ck} value={cv} depth={depth + 1} parentKey={k} onChange={(nv) => onChange({ ...value, [ck]: nv })} />)}
      </fieldset>
    );
  }

  if (typeof value === 'boolean') {
    return <div className="f"><label className="chk"><input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}</label></div>;
  }
  if (typeof value === 'number') {
    return <div className="f"><label>{label}</label><input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} /></div>;
  }
  // strings
  if (k === 'icon') {
    return <div className="f"><label>Icon</label><select value={value} onChange={(e) => onChange(e.target.value)}>{iconNames.map((n) => <option key={n}>{n}</option>)}</select></div>;
  }
  if (k === 'color') {
    return <div className="f"><label>{label}</label><div className="color"><input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : '#000000'} onChange={(e) => onChange(e.target.value)} /><input value={value} onChange={(e) => onChange(e.target.value)} /></div></div>;
  }
  if (MEDIA_KEYS.test(k) || MEDIA_KEYS.test(parentKey || '')) {
    return <div className="f"><label>{MEDIA_KEYS.test(k) ? label : `${label}`}</label><MediaField value={value} onChange={onChange} /></div>;
  }
  const hints = { phone: 'e.g. +966 5X XXX XXXX', whatsapp: 'Digits only with country code, e.g. 9665XXXXXXXX', email: 'Enquiries from the website are also emailed here (when mail is configured)', pos: 'Photo focus, e.g. "50% 50%"' };
  return <div className="f"><label>{label}</label><Text value={value} onChange={onChange} />{hints[k] && <em className="hint">{hints[k]}</em>}</div>;
}

export default function ContentEditor() {
  const { tab } = useParams();
  const def = TABS.find((t) => t.id === tab);
  const [doc, setDoc] = useState(null);
  const saved = useRef('');
  const [state, setState] = useState({ s: 'idle', msg: '' });

  useEffect(() => {
    let live = true;
    api('/admin/content', { auth: true }).then(({ content }) => {
      const d = getDefaults();
      deepApply(d, content);
      if (live) { setDoc(d); saved.current = JSON.stringify(d); }
    }).catch((e) => live && setState({ s: 'err', msg: e.message }));
    return () => { live = false; };
  }, []);

  const dirty = doc && JSON.stringify(doc) !== saved.current;
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!def) return <Navigate to="/admin" replace />;
  if (!doc) return <p className="adm-sub">{state.s === 'err' ? state.msg : 'Loading…'}</p>;

  const save = async () => {
    setState({ s: 'saving', msg: '' });
    try {
      await api('/admin/content', { method: 'PUT', json: { content: doc }, auth: true });
      saved.current = JSON.stringify(doc);
      applyContent(doc);
      setState({ s: 'ok', msg: 'Saved – live on the website now' });
      setTimeout(() => setState((x) => (x.s === 'ok' ? { s: 'idle', msg: '' } : x)), 3500);
    } catch (e) { setState({ s: 'err', msg: e.message }); }
  };
  const reset = async () => {
    if (!confirm('Reset ALL website text and images to the original defaults? Your gallery photos and messages are kept.')) return;
    await api('/admin/content', { method: 'DELETE', auth: true });
    location.reload();
  };

  return (
    <>
      <div className="adm-savebar">
        <div><h1 className="adm-h1">{def.label}</h1><p className="adm-sub">{def.hint}</p></div>
        <div className="save-ctl">
          {state.msg && <span className={`msg ${state.s}`}>{state.msg}</span>}
          {dirty && state.s !== 'saving' && <span className="msg dirty">Unsaved changes</span>}
          <button className="adm-btn primary" onClick={save} disabled={state.s === 'saving' || !dirty}>{state.s === 'saving' ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
      <div className="editor">
        {def.keys.map((key) => (
          <Node key={key} k={key} value={doc[key]} depth={0} onChange={(nv) => setDoc({ ...doc, [key]: nv })} />
        ))}
      </div>
      <div className="adm-reset"><button className="adm-btn ghost danger" onClick={reset}>Reset all content to defaults…</button></div>
    </>
  );
}
