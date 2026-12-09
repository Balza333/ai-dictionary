const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const root = path.resolve(__dirname, '..');
const local = file => pathToFileURL(path.join(root, file)).href;
const key = 'learning-v1:it-passport:abbreviation-card-mastery';
const progress = 'learning-v1:it-passport:progress';
const resume = 'learning-v1:it-passport:commute-session';

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport: {width: 320, height: 720}, isMobile: true, hasTouch: true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(local('index.html') + '?material=ai-dictionary');
    const link = page.getByRole('link', {name: /略語カード/});
    assert.ok(await link.isHidden());
    await page.selectOption('#materialSelect', 'it-passport');
    await page.waitForURL('**/index.html?material=it-passport');
    await page.evaluate(keys => keys.forEach(key => localStorage.setItem(key, '{"keep":true}')), [progress, resume]);
    await link.click();
    await page.waitForURL('**/abbreviation-cards.html');
    const card = page.locator('#flashcard');
    const mode = page.locator('#cardMode');
    const id = () => card.getAttribute('data-card-id');
    const front = async () => assert.equal(await card.getAttribute('aria-expanded'), 'false');
    assert.equal(await id(), 'kpi');
    await front();
    assert.ok(await page.getByRole('button', {name: '覚えた', exact: true}).isHidden());
    await card.tap();
    assert.equal(await page.locator('#cardEnglish').textContent(), 'Key Performance Indicator');
    assert.equal(await page.locator('#cardTranslation').textContent(), '重要業績評価指標');
    await card.tap();
    await front();
    await card.focus();
    await page.keyboard.press('Space');
    assert.equal(await card.getAttribute('aria-expanded'), 'true');
    await page.locator('#cardNext').tap();
    assert.equal(await id(), 'kgi');
    await front();
    await page.locator('#cardPrev').tap();
    assert.equal(await id(), 'kpi');
    await front();
    assert.equal(await page.evaluate(key => localStorage.getItem(key), key), null);
    await mode.selectOption('weak');
    await page.getByText('苦手カードはありません。').waitFor();
    await mode.selectOption('ordered');
    await card.tap();
    await page.locator('#cardWeak').tap();
    assert.equal(await id(), 'kgi');
    await front();
    await page.reload();
    await mode.selectOption('weak');
    assert.equal(await id(), 'kpi');
    await card.tap();
    await page.locator('#cardMastered').tap();
    await page.getByText('苦手カードはありません。').waitFor();
    assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key), {kpi: 'mastered'});
    assert.deepEqual(await page.evaluate(keys => keys.map(key => localStorage.getItem(key)), [progress, resume]),
      ['{"keep":true}', '{"keep":true}']);
    for (const [value, count] of [['shuffle', 20], ['check', 10]]) {
      await mode.selectOption(value);
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        seen.add(await id());
        await front();
        await page.locator('#cardNext').tap();
      }
      assert.equal(seen.size, count);
      await page.getByText('このセットは終了です。').waitFor();
    }
    await mode.selectOption('ordered');
    for (let i = 0; i < 19; i++) await page.locator('#cardNext').tap();
    await card.tap();
    assert.equal(await page.locator('#cardEnglish').textContent(), 'Dynamic Host Configuration Protocol');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.ok(await page.locator('#cardNext').isEnabled());
    assert.deepEqual(errors, []);

    const desktop = await browser.newPage({viewport: {width: 1280, height: 800}});
    await desktop.route('**/materials/abbreviation-cards.js', route => route.fulfill({
      contentType: 'text/javascript',
      body: fs.readFileSync(path.join(root, 'materials/abbreviation-cards.js'), 'utf8') +
        '\nABBREVIATION_CARDS.splice(2);'
    }));
    await desktop.goto(local('abbreviation-cards.html'));
    await desktop.selectOption('#cardMode', 'check');
    await desktop.getByText(/1 \/ 2 枚/).waitFor();
    await desktop.locator('#cardNext').click();
    await desktop.getByText(/2 \/ 2 枚/).waitFor();
    await desktop.locator('#cardNext').click();
    await desktop.getByText('このセットは終了です。').waitFor();
  } finally {
    await browser.close();
  }
  console.log('Abbreviation cards passed: home routing, flip, navigation, unique modes, isolated mastery, empty and short decks, mobile wrapping.');
})().catch(error => {console.error(error); process.exitCode = 1;});
