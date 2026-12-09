import { useRef, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from './lang.jsx';
import { legal } from './content.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Projects from './pages/Projects.jsx';
import Equipment from './pages/Equipment.jsx';
import Credentials from './pages/Credentials.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import SceneRender from './pages/SceneRender.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import CompanyProfile from './pages/CompanyProfile.jsx';
import Seo from './components/Seo.jsx';
import Quote from './pages/Quote.jsx';
import Review from './pages/Review.jsx';
import Careers from './pages/Careers.jsx';
import CallFab from './components/CallFab.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import Contact from './pages/Contact.jsx';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (ref.current) ref.current.style.transform = `scaleX(${p})`; };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="scrollbar" ref={ref} />;
}

function Shell() {
  const { pathname } = useLocation();
  const { t } = useLang();
  if (pathname.startsWith('/company-profile')) {
    return <Routes><Route path="/company-profile" element={<CompanyProfile />} /></Routes>;
  }
  if (pathname.startsWith('/scene-render')) {
    return <Routes><Route path="/scene-render/:n" element={<SceneRender />} /></Routes>;
  }
  if (pathname.startsWith('/admin')) {
    return <Suspense fallback={<div className="splash" />}><AdminApp /></Suspense>;
  }
  return (
    <>
      <a href="#main" className="skip">{t(legal.ui.skip)}</a>
      <Seo />
      <CookieBanner />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/credentials" element={<Credentials />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/review" element={<Review />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
      <CallFab />
      <ScrollBar />
    </>
  );
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollTop />
        <Shell />
      </BrowserRouter>
    </LangProvider>
  );
}
