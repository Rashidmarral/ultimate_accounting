import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import Intro from './components/Intro.jsx';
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

  const [introDone, setIntroDone] = useState(false);
  const isAdmin = typeof location !== 'undefined' && /^\/(admin|scene-render|company-profile)/.test(location.pathname);
  const showIntro = !isAdmin && !introDone;

  return (
    <>
      {state.ready && (
        <Ctx.Provider value={{ apiOnline: state.apiOnline, reload: load }}><div key={state.v} className="app-root">{children}</div></Ctx.Provider>
      )}
      {(!state.ready || showIntro) && <Intro ready={state.ready} skip={isAdmin} onDone={() => setIntroDone(true)} />}
    </>
  );
}
