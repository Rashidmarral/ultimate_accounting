// Drop images into  src/assets/gallery/  and they appear on the Projects page automatically.
// File-name format:   category-NN-short-name.jpg   e.g.  roads-02-station-paving.jpg
// Categories: roads · sidewalks · industrial · equipment · team   (anything else → "other")
import { captions } from './captions.js';

const files = import.meta.glob('./assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const known = ['roads', 'sidewalks', 'industrial', 'equipment', 'team'];

const bundled = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src], i) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '');
    const [prefix, num] = name.split(/[-_ ]/);
    return { id: i, src, name, num: Number(num), cat: known.includes(prefix.toLowerCase()) ? prefix.toLowerCase() : 'other', caption: captions[name] || null };
  });

// Pick a photo by its number, e.g. photo(17)  (used for page artwork)
export const photo = (n) => gallery.find((g) => g.num === n)?.src;

export const gallery = [...bundled];
export const bundledGallery = bundled;

// Replace the gallery with the photos managed in the Admin Panel (when any exist).
export function setRemoteGallery(items) {
  if (!Array.isArray(items) || !items.length) return;
  gallery.splice(0, gallery.length, ...items.map((g, i) => ({
    id: `r${g.id}`, remoteId: g.id, src: g.url, name: `photo-${g.id}`, num: g.id, cat: g.category || 'other',
    caption: g.caption && (g.caption.en || g.caption.ar) ? g.caption : null,
  })));
}
