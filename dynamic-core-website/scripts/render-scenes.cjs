// Renders the three animated road-construction scenes to MP4 (needs: playwright, ffmpeg, site served on :8000 or SITE=...).
// Usage: node scripts/render-scenes.cjs        → writes public/video/scene-*.mp4
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const SITE = process.env.SITE || 'http://127.0.0.1:8000';
const W = 1280, H = 560, FPS = 30, SECS = 11;
const names = ['scene-paving', 'scene-excavation', 'scene-finishing'];
(async () => {
  const browser = await chromium.launch();
  for (let n = 1; n <= 3; n++) {
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.goto(`${SITE}/scene-render/${n}`);
    await page.waitForSelector('.render-frame svg');
    await page.evaluate(() => document.fonts.ready);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scene-'));
    const total = FPS * SECS;
    for (let f = 0; f < total; f++) {
      await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), (f / FPS) * 1000);
      await page.screenshot({ path: path.join(dir, `f${String(f).padStart(4, '0')}.png`) });
    }
    const out = path.join(__dirname, '..', 'public', 'video', `${names[n - 1]}.mp4`);
    execFileSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', path.join(dir, 'f%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', '-preset', 'slow', '-movflags', '+faststart', '-an', out], { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-i', out, '-vframes', '1', '-ss', '4', path.join(__dirname, '..', 'public', 'video', `${names[n - 1]}.jpg`)], { stdio: 'ignore' });
    fs.rmSync(dir, { recursive: true, force: true });
    console.log('rendered', out, (fs.statSync(out).size / 1e6).toFixed(2) + ' MB');
    await page.close();
  }
  await browser.close();
})();
