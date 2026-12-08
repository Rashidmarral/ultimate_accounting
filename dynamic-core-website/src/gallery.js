// Drop images into  src/assets/gallery/  and they appear on the Projects page automatically.
// Optional: prefix the file name with a category to enable filtering, e.g.
//   roads-01.jpg   sidewalks-riyadh.webp   equipment-grader.jpg   team-site.jpg
const files = import.meta.glob('./assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const known = ['roads', 'sidewalks', 'equipment', 'team'];

export const gallery = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src], i) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '');
    const prefix = name.split(/[-_ ]/)[0].toLowerCase();
    return { id: i, src, name, cat: known.includes(prefix) ? prefix : 'other' };
  });
