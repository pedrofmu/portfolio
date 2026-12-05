async (page) => {
  const out = {};
  for (const lang of ['es','ca','en']) for (const w of [1024,1180,1280,1440,1680,1920]) {
    await page.setViewportSize({width:w,height:900});
    await page.goto(`http://localhost:3123/${lang}/`); await page.waitForTimeout(300);
    out[`${lang}-${w}`] = await page.evaluate(() => {
      const h=document.querySelector('#hero-title'); const r=document.createRange(); r.selectNodeContents(h);
      const tops=new Set([...r.getClientRects()].filter(b=>b.width>2).map(b=>Math.round(b.top/20)));
      const right=Math.max(...[...r.getClientRects()].map(b=>b.right));
      const b=e=>{const x=document.querySelector(e).getBoundingClientRect(); return [Math.round(x.left),Math.round(x.top),Math.round(x.width),Math.round(x.bottom)];};
      const btn=b('#inicio a[href="#contacto"]'), pr=b('#inicio aside button'), h1=b('#hero-title');
      return {lines:tops.size, h1Right:Math.round(right), printL:pr[0], printW:pr[2], textMid:Math.round((h1[1]+btn[3])/2), printMid:Math.round(pr[1]+pr[2]/2), sx: document.documentElement.scrollWidth>innerWidth};
    });
  }
  return out;
}
