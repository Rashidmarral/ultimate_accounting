// After `vite build` into backend/public: Laravel owns index.php, so the SPA shell becomes app.html.
import { renameSync, existsSync } from 'node:fs';
const from = new URL('../backend/public/index.html', import.meta.url);
const to = new URL('../backend/public/app.html', import.meta.url);
if (existsSync(from)) { renameSync(from, to); console.log('✓ backend/public/app.html ready'); }
