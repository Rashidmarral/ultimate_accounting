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
Prefix names to enable filters: `roads-01.jpg`, `sidewalks-02.jpg`, `equipment-03.jpg`, `team-04.jpg`.

## Official Vision 2030 logo
Place the official file at `public/images/vision2030.svg` – it replaces the built-in drawing automatically.

`public/.htaccess` (Apache) and `public/_redirects` (Netlify) are included for page routing.
