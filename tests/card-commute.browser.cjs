const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport: {width: 320, height: 720}, isMobile: true, hasTouch: true});
    await page.addInitScript(() => {
      window.handlers = {};
      const install = navigator.mediaSession.setActionHandler.bind(navigator.mediaSession);
      navigator.mediaSession.setActionHandler = (name, handler) => {
        install(name, handler);
        window.handlers[name] = handler;
      };
    });
    const url = pathToFileURL(path.resolve(__dirname, '../commute.html')).href;
    await page.goto(url + '?material=it-passport&format=cards');
    const prefix = 'learning-v1:it-passport:';
    const oldKeys = ['commute-session', 'commute-expansions-session', 'commute-expansions-session-all', 'abbreviation-card-mastery'];
    await page.evaluate(({prefix, oldKeys}) => {
      for (const key of oldKeys) localStorage.setItem(prefix + key, '{"keep":true}');
    }, {prefix, oldKeys});
    const selector = page.locator('#commuteExpansionChapter');
    const audio = page.locator('#commuteAudio');
    const choose = async id => {
      await selector.selectOption(id);
      await page.waitForURL('**/*scope=' + id);
    };
    const ready = () => page.waitForFunction(() => {
      const player = document.querySelector('#commuteAudio');
      return player.readyState >= 2 && !player.seeking;
    });
    const read = id => page.evaluate(key => localStorage.getItem(key), prefix + id);
    const checkpoints = new Map();
    for (const [id, count] of [['all', 150], ['strategy', 55], ['management', 17], ['technology', 78]]) {
      if (id !== 'all') await choose(id);
      assert.match(await selector.locator('option:checked').textContent(), new RegExp(count + '語'));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.selectOption('#commuteRate', '1.5');
      await page.selectOption('#commuteRepeat', 'repeat');
      await page.locator('#commuteStart').click();
      await ready();
      const source = await page.evaluate(id => IT_PASSPORT_CARD_AUDIO.sources.find(item => item.id === 'cards-' + id), id);
      assert.ok((await audio.getAttribute('src')).includes(source.file));
      assert.ok(Math.abs((await audio.evaluate(player => player.duration)) - source.duration) < .06);
      assert.equal(await audio.evaluate(player => player.playbackRate), 1.5);
      assert.ok(await audio.evaluate(player => player.loop));
      if (id === 'all') {
        const boundaries = source.cues.filter((cue, i) => i && cue.chapterId !== source.cues[i - 1].chapterId);
        assert.equal(boundaries.length, 2);
        for (const cue of boundaries) {
          await audio.evaluate((player, at) => {player.currentTime = at - .15;}, cue.start);
          await page.waitForFunction(name => navigator.mediaSession.metadata.title === name, cue.name);
          assert.equal(await page.locator('#commuteChapter').textContent(),
            cue.chapterId === 'management' ? 'マネジメント' : 'テクノロジ');
          assert.ok((await audio.getAttribute('src')).includes(source.file));
        }
        await audio.evaluate(player => {player.currentTime = player.duration - .15;});
        await page.waitForFunction(() => document.querySelector('audio').currentTime < 2);
      }
      await page.evaluate(() => {handlers.pause(); handlers.nexttrack(); handlers.previoustrack();});
      const position = source.cues.at(-1).start + .4;
      await page.evaluate(time => handlers.seekto({seekTime: time}), position);
      await ready();
      assert.equal(await page.locator('#commuteTerm').textContent(), source.cues.at(-1).name);
      checkpoints.set(id, await read('commute-cards-session-' + id));
    }
    for (const [id, checkpoint] of checkpoints) {
      await choose(id);
      await page.reload();
      await ready();
      assert.equal(await read('commute-cards-session-' + id), checkpoint);
      assert.ok(Math.abs(await audio.evaluate(player => player.currentTime) - JSON.parse(checkpoint).position) < .01);
    }
    for (const key of oldKeys) assert.equal(await read(key), '{"keep":true}');
  } finally {
    await browser.close();
  }
  console.log('Card commute passed: four sources, boundaries, Media Session, rate, loop and isolated resume.');
})().catch(error => {console.error(error); process.exitCode = 1;});
