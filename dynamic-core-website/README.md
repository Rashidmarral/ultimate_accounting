# Dynamic Core Contracting – Website (React + Vite)

Bilingual (EN / AR, RTL) multi-page site: Home, About, Services, Projects, Credentials, Contact.

## Run
    npm install
    npm run dev      # local preview
    npm run build    # outputs dist/ – upload its contents to any web host

## Edit content
- `src/config.js`  – company numbers, address, **phone / email / WhatsApp** (empty = hidden)
- `src/content.js` – all English + Arabic text

## Add gallery photos
Drop images into `src/assets/gallery/`. They appear on the Projects page automatically.
Name them `category-NN-name.jpg` (categories: roads, sidewalks, industrial, equipment, team) to enable filters, e.g. `roads-20-new-street.jpg`.
Optional bilingual captions: add the file name (without extension) to `src/captions.js`.

## Video
Replace `public/video/site-work.mp4` and `site-work.jpg` (poster) to change the on-site video.

## 3D
The hero 3D logo scene is `src/components/Hero3D.jsx` (three.js, lazy-loaded, falls back to the flat logo without WebGL).

## Official Vision 2030 logo
Place the official file at `public/images/vision2030.svg` – it replaces the built-in drawing automatically.

`public/.htaccess` (Apache) and `public/_redirects` (Netlify) are included for page routing.

## Admin panel & backend
The site now includes a Laravel API and an admin panel at `/admin` that manages all content, the gallery and contact
messages. See [DEPLOY.md](DEPLOY.md) for installation and deployment.
