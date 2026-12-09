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
    await page.evaluate(key => localStorage.setItem(key, '{"wbs":"mastered"}'), key);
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
    const audio = page.locator('#flashcardAudio');
    assert.ok(await audio.evaluate(player => player.paused && !player.getAttribute('src')));
    await page.locator('#cardPlayAudio').tap();
    await page.waitForFunction(() => {
      const player = document.querySelector('#flashcardAudio');
      return !player.paused && player.currentTime > 0;
    });
    assert.equal(await audio.getAttribute('src'), 'commute-media/kpi-pronunciation.mp3');
    assert.equal(await card.getAttribute('aria-expanded'), 'true');
    await card.tap();
    await front();
    await card.focus();
    await page.keyboard.press('Space');
    assert.equal(await card.getAttribute('aria-expanded'), 'true');
    await page.locator('#cardPlayAudio').tap();
    await page.waitForFunction(() => !document.querySelector('#flashcardAudio').paused);
    await page.locator('#cardNext').tap();
    assert.ok(await audio.evaluate(player => player.paused && !player.getAttribute('src')));
    assert.equal(await id(), 'kgi');
    await front();
    await page.locator('#cardPrev').tap();
    assert.equal(await id(), 'kpi');
    await front();
    assert.equal(await page.evaluate(key => localStorage.getItem(key), key), '{"wbs":"mastered"}');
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
    assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key), {wbs: 'mastered', kpi: 'mastered'});
    assert.deepEqual(await page.evaluate(keys => keys.map(key => localStorage.getItem(key)), [progress, resume]),
      ['{"keep":true}', '{"keep":true}']);
    const cards = await page.evaluate(() => ABBREVIATION_CARDS);
    assert.equal(cards.length, 150);
    assert.equal(new Set(cards.map(card => card.id)).size, 150);
    assert.ok(cards.every(card => card.name && card.english && card.translation && card.definition));
    const audioIds = await page.evaluate(() => IT_PASSPORT_MATERIAL.terms.filter(term => term.pronunciationPreview).map(term => term.id));
    assert.equal(audioIds.length, 48);
    for (const termId of audioIds) assert.ok(cards.some(card => card.id === termId));
    const field = page.locator('#cardField');
    await field.selectOption('management');
    await mode.selectOption('ordered');
    assert.equal(await id(), 'wbs');
    assert.match(await page.locator('#cardPosition').textContent(), /覚えた/);
    const management = cards.filter(card => card.field === 'management');
    for (const [value, count] of [['shuffle', management.length], ['check', 10]]) {
      await mode.selectOption(value);
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        const current = await id();
        assert.ok(management.some(card => card.id === current));
        seen.add(current);
        await front();
        await page.locator('#cardNext').tap();
      }
      assert.equal(seen.size, count);
      await page.getByText('このセットは終了です。').waitFor();
    }
    await field.selectOption('strategy');
    assert.ok(cards.some(card => card.id === 'kpi' && card.field === 'strategy'));
    await mode.selectOption('ordered');
    await card.tap();
    await page.locator('#cardWeak').tap();
    await field.selectOption('technology');
    await mode.selectOption('weak');
    await page.getByText('苦手カードはありません。').waitFor();
    await field.selectOption('strategy');
    assert.equal(await id(), 'kpi');
    await front();
    await field.selectOption('all');
    await mode.selectOption('ordered');
    for (let i = 0; i < 19; i++) await page.locator('#cardNext').tap();
    await card.tap();
    assert.equal(await page.locator('#cardEnglish').textContent(), 'Dynamic Host Configuration Protocol');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    for (const width of [320, 390]) {
      await page.setViewportSize({width, height: 720});
      const controls = await page.locator('#cardPrev,#cardNext,#cardWeak,#cardMastered').evaluateAll(buttons =>
        Object.fromEntries(buttons.map(button => [button.id, button.getBoundingClientRect().toJSON()])));
      assert.ok(controls.cardPrev.bottom <= controls.cardWeak.top);
      assert.ok(controls.cardNext.bottom <= controls.cardMastered.top);
      assert.ok(controls.cardPrev.left < controls.cardNext.left && controls.cardWeak.left < controls.cardMastered.left);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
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
