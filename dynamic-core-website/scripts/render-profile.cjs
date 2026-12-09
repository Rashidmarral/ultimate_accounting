// Generates the company-profile PDFs (EN + AR) from the live site: node scripts/render-profile.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const SITE = process.env.SITE || 'http://127.0.0.1:8000';
(async () => {
  const b = await chromium.launch();
  fs.mkdirSync(path.join(__dirname, '..', 'public', 'docs'), { recursive: true });
  for (const lang of ['en', 'ar']) {
    const p = await b.newPage();
    await p.goto(`${SITE}/company-profile?lang=${lang}`);
    await p.waitForSelector('.prof');
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(800);
    const out = path.join(__dirname, '..', 'public', 'docs', `Dynamic-Core-Profile-${lang.toUpperCase()}.pdf`);
    await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('wrote', out, (fs.statSync(out).size / 1e3).toFixed(0) + ' KB');
    await p.close();
  }
  await b.close();
})();
