import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from './api.js';
import { applyContent } from './content.js';
import { setRemoteGallery } from './gallery.js';
import { site } from './content.js';

const Ctx = createContext({ apiOnline: false, reload: () => {} });
export const useSite = () => useContext(Ctx);

// Loads the content saved in the Admin Panel and merges it over the built-in defaults.
// If the API isn't reachable (static hosting) the website simply uses the defaults.
export function ContentProvider({ children }) {
  const [state, setState] = useState({ ready: false, apiOnline: false, v: 0 });

  const load = useCallback(async () => {
    try {
      const data = await api('/site', { timeout: 3500 });
      applyContent(data.content);
      setRemoteGallery(data.gallery);
      setState((s) => ({ ready: true, apiOnline: true, v: s.v + 1 }));
    } catch {
      setState((s) => ({ ready: true, apiOnline: false, v: s.v }));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (!state.ready) {
    return (
      <div className="splash"><img src={site.logo} alt="" /><span /></div>
    );
  }
  return <Ctx.Provider value={{ apiOnline: state.apiOnline, reload: load }}><div key={state.v} className="app-root">{children}</div></Ctx.Provider>;
}
