import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LangProvider } from './lang.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Projects from './pages/Projects.jsx';
import Equipment from './pages/Equipment.jsx';
import Credentials from './pages/Credentials.jsx';
import Quote from './pages/Quote.jsx';
import Contact from './pages/Contact.jsx';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

function Shell() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return <Suspense fallback={<div className="splash" />}><AdminApp /></Suspense>;
  }
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/credentials" element={<Credentials />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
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
