// node render.js in.html out.pdf [pngprefix]
const { chromium } = require('playwright');
(async () => {
  const [,, inp, out, png] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 816, height: 1056 } });
  await p.goto('file://' + inp, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.sheet, .grow')].map((e,i)=>({i, cls:e.className, sh:e.scrollHeight, ch:e.clientHeight})).filter(x=>x.sh>x.ch+1));
  console.log('overflow', JSON.stringify(over));
  const fonts = await p.evaluate(() => [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight));
  console.log('fonts', [...new Set(fonts)].join(', '));
  await p.pdf({ path: out, format: 'Letter', printBackground: true, margin: {top:0,bottom:0,left:0,right:0} });
  if (png) { const s = await p.$$('.sheet'); for (let i=0;i<s.length;i++) await s[i].screenshot({ path: `${png}-${i+1}.png` }); }
  await b.close();
})();
