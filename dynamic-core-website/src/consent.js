// Cookie consent + analytics loader. Nothing is loaded or stored until the visitor accepts.
import { tracking } from './content.js';

const KEY = 'dc-consent';
export const hasTracking = () => !!(tracking.ga4 || tracking.metaPixel);
export const getConsent = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
export const setConsent = (analytics) => {
  localStorage.setItem(KEY, JSON.stringify({ analytics, ts: Date.now() }));
  window.dispatchEvent(new Event('dc-consent'));
  if (analytics) loadAnalytics(); else unloadAnalytics();
};

let loaded = false;
const inject = (src) => new Promise((res) => { const s = document.createElement('script'); s.async = true; s.src = src; s.onload = res; s.onerror = res; document.head.appendChild(s); });

export function loadAnalytics() {
  if (loaded || !hasTracking() || !getConsent()?.analytics) return;
  loaded = true;
  if (/^G-[A-Z0-9]+$/i.test(tracking.ga4 || '')) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', tracking.ga4, { anonymize_ip: true, send_page_view: false });
    inject(`https://www.googletagmanager.com/gtag/js?id=${tracking.ga4}`);
  }
  if (/^\d{8,20}$/.test(tracking.metaPixel || '')) {
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', tracking.metaPixel);
  }
  trackPage(location.pathname);
}

function unloadAnalytics() {
  // Stop sending and drop the cookies we may have set; a reload fully removes the scripts.
  if (/^G-[A-Z0-9]+$/i.test(tracking.ga4 || '')) window[`ga-disable-${tracking.ga4}`] = true;
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_gid|_fbp|_gat)/.test(n)).forEach((n) => { document.cookie = `${n}=; Max-Age=0; path=/`; document.cookie = `${n}=; Max-Age=0; path=/; domain=${location.hostname}`; });
  loaded = false;
}

export function trackPage(path) {
  if (!loaded) return;
  window.gtag?.('event', 'page_view', { page_path: path, page_location: location.href, page_title: document.title });
  window.fbq?.('track', 'PageView');
}
export function trackEvent(name, params) {
  if (!loaded) return;
  window.gtag?.('event', name, params);
  if (name === 'generate_lead') window.fbq?.('track', 'Lead');
}
