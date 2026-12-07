const { chromium } = require('playwright');
(async () => {
  const shots = (process.env.SHOTS||require('os').tmpdir())+'/';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 420, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://127.0.0.1:8765/medical/');
  await p.waitForSelector('[data-act="new"]');
  await p.screenshot({ path: shots + 's1.png', fullPage: true });
  await p.click('[data-act="new"]');
  // Settings screen: N questions (slider, 20-150) and pass mark (dropdown).
  const N = +(process.env.N || 23), PASSMARK = process.env.PASSMARK || '70';
  await p.waitForSelector('#mx-n');
  await p.$eval('#mx-n', (el, v) => { el.value = v; el.dispatchEvent(new Event('input')); }, String(N));
  await p.selectOption('#mx-pass', PASSMARK);
  console.log('setup |', (await p.innerText('#mx-setup-sum')).replace(/\s+/g, ' '));
  await p.screenshot({ path: shots + 's1b.png', fullPage: true });
  await p.click('[data-act="go"]');
  let n = 0;
  while (true) {
    await p.waitForSelector('.mx-q');
    const opts = await p.$$('.mx-q .mx-opt');
    await opts[n % 5].click();
    await p.click('[data-act="check"]');
    if (n === 0) await p.screenshot({ path: shots + 's2.png', fullPage: true });
    if (n === 2) { await p.reload(); await p.waitForSelector('.mx-q'); }
    n++;
    const next = await p.$('[data-act="next"]');
    const txt = await next.innerText();
    await next.click();
    if (/Finish/.test(txt)) break;
  }
  await p.waitForSelector('.mx-result');
  console.log('answered', n, '|', await p.innerText('.mx-big'), '|', (await p.innerText('.mx-result')).replace(/\s+/g,' ').slice(0,300));
  await p.screenshot({ path: shots + 's3.png' });
  if (n !== N) errs.push('expected ' + N + ' questions, got ' + n);
  console.log('errors', errs);
  await b.close();
})();
