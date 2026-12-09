import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { legal, ui } from '../content.js';
import Icon from '../components/Icon.jsx';

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="nf">
      <div className="nf-road"><i /></div>
      <b className="nf-code">404</b>
      <h1>{t(legal.ui.notfound)}</h1>
      <p>{t(legal.ui.notfoundText)}</p>
      <div><Link to="/" className="btn btn-red">{t(legal.ui.home)} <Icon name="arrow" size={18} className="flip" /></Link> <Link to="/services" className="btn btn-navy">{t(ui.cta.services)}</Link></div>
    </section>
  );
}
