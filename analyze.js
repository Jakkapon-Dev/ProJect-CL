const data = require('./app/backend/data/products.json');
console.log('Total products:', data.length);
console.log('');

const seasons = ['spring', 'summer', 'autumn', 'winter'];
seasons.forEach(season => {
  const prods = data.filter(p => p.targetSeason === season);
  console.log(season.toUpperCase() + ': ' + prods.length + ' products');

  const cats = {};
  prods.forEach(p => {
    if (!cats[p.category]) cats[p.category] = [];
    cats[p.category].push(p);
  });

  Object.keys(cats).forEach(cat => {
    console.log('  [' + cat + ']: ' + cats[cat].length);
    const types = {};
    cats[cat].forEach(p => {
      const img = (p.image || '').replace(/\\/g, '/');
      const parts = img.split('/');
      const imagesIdx = parts.indexOf('images');
      let type = 'unknown';
      if (imagesIdx >= 0 && parts.length > imagesIdx + 3) {
        type = parts[imagesIdx + 3];
      }
      if (!types[type]) types[type] = [];
      types[type].push(p.name);
    });
    Object.keys(types).forEach(type => {
      console.log('    - ' + type + ': ' + types[type].length + ' variants');
      types[type].forEach(n => console.log('      * ' + n));
    });
  });
  console.log('');
});
