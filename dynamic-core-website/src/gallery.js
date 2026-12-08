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

export const gallery = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src], i) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '');
    const [prefix, num] = name.split(/[-_ ]/);
    return { id: i, src, name, num: Number(num), cat: known.includes(prefix.toLowerCase()) ? prefix.toLowerCase() : 'other', caption: captions[name] || null };
  });

// Pick a photo by its number, e.g. photo(17)  (used for page artwork)
export const photo = (n) => gallery.find((g) => g.num === n)?.src;
