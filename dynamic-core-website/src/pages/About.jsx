import { useLang } from '../lang.jsx';
import { about } from '../content.js';
import { company } from '../config.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Safety from '../components/Safety.jsx';
import Vision2030 from '../components/Vision2030.jsx';

export default function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero data={about.title} sub={about.sub} />

      <section className="section">
        <div className="container split">
          <Reveal className="split-text">
            <p className="lead">{t(about.p1)}</p>
            <p>{t(about.p2)}</p>
            <ul className="facts">
              <li><b>{t({ en: 'Legal form', ar: 'الكيان القانوني' })}</b><span>{t(company.entityType)}</span></li>
              <li><b>{t({ en: 'Established', ar: 'تاريخ التأسيس' })}</b><span>{company.established}</span></li>
              <li><b>{t({ en: 'Headquarters', ar: 'المقر' })}</b><span>{t({ en: 'Makkah Al-Mukarramah', ar: 'مكة المكرمة' })}</span></li>
              <li><b>{t({ en: 'Core activity', ar: 'النشاط الرئيسي' })}</b><span>{t(company.activity)}</span></li>
            </ul>
          </Reveal>
          <Reveal delay={120} className="split-media">
            <div className="ring-frame"><div className="ring-img" style={{ backgroundImage: `url(${about.img})` }} /></div>
          </Reveal>
        </div>
      </section>

      <section className="section dark vision-band">
        <div className="container vg">
          <Reveal className="vg-vision glass">
            <span className="kicker light">{t(about.visionTitle)}</span>
            <p>{t(about.vision)}</p>
          </Reveal>
          <div className="vg-goals">
            <Reveal><h3 className="goals-h">{t(about.goalsTitle)}</h3></Reveal>
            {about.goals.map((g, i) => (
              <Reveal key={i} delay={i * 90} className="goal glass">
                <span className="goal-n">0{i + 1}</span>
                <p>{t(g)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="v2030-block">
            <div className="v2030-logo"><Vision2030 height={90} /></div>
            <div>
              <h3>{t(about.v2030Title)}</h3>
              <p>{t(about.v2030)}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Safety />

      <section className="section values">
        <div className="container">
          <Reveal><h2 className="plain-h">{t(about.valuesTitle)}</h2></Reveal>
          <div className="values-grid">
            {about.values.map((v, i) => (
              <Reveal key={i} delay={i * 80} className="value">
                <Icon name="check" size={22} />
                <h4>{t(v.t)}</h4>
                <p>{t(v.d)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
