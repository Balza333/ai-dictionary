const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport: {width: 320, height: 720}, isMobile: true, hasTouch: true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(__dirname, '../abbreviation-audio-preview.html')).href);
    const field = page.locator('#cardAudioField');
    const term = page.locator('#cardAudioTerm');
    const player = page.locator('#cardAudioPlayer');
    const options = () => term.locator('option').evaluateAll(items => items.map(item => item.value));
    const all = await options();
    assert.equal(all.length, 102);
    assert.equal(new Set(all).size, 102);
    const listed = [];
    for (const [name, count] of [['strategy', 32], ['management', 11], ['technology', 59]]) {
      await field.selectOption(name);
      const ids = await options();
      assert.equal(ids.length, count);
      listed.push(...ids);
      await player.evaluate(audio => audio.play());
      assert.ok(await player.evaluate(audio => !audio.paused && audio.duration > 0));
      await player.evaluate(audio => {audio.currentTime = audio.duration - .1;});
      await page.waitForFunction(id => document.querySelector('#cardAudioTerm').value === id, ids[1]);
      await term.selectOption(ids.at(-1));
      await player.evaluate(audio => audio.play());
      await player.evaluate(audio => {audio.currentTime = audio.duration - .1;});
      await page.getByText('選んだ範囲の再生が終わりました。').waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    assert.deepEqual(listed.sort(), all.sort());
    await field.selectOption('all');
    await term.selectOption('card-b2b');
    assert.equal(await page.locator('#cardAudioEnglish').textContent(), 'Business-to-Business');
    assert.match(await player.getAttribute('src'), /card-b2b\.mp3$/);
    await term.selectOption('card-cobit');
    await player.evaluate(audio => audio.play());
    await player.evaluate(audio => {audio.currentTime = audio.duration - .1;});
    await page.waitForFunction(() => document.querySelector('#cardAudioTerm').value === 'card-ai');
    assert.deepEqual(errors, []);
    console.log('Card audio preview passed: 102 unique clips, three field scopes, playback, automatic next/finish and mobile layout.');
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
