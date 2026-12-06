const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');

const url = pathToFileURL(path.resolve(__dirname, '../commute.html')).href;
const prefix = 'learning-v1:it-passport:';
const quickKey = prefix + 'commute-session';
const previewKey = prefix + 'commute-expansions-session';
const projectKey = previewKey + '-project';
const chapterKey = prefix + 'commute-expansions-chapter';
const quickSettings = prefix + 'commute-settings';
const progress = prefix + 'progress';

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      window.handlers = {};
      const session = navigator.mediaSession;
      const register = session.setActionHandler.bind(session);
      session.setActionHandler = (name, fn) => {register(name, fn); window.handlers[name] = fn;};
    });
    const raw = key => page.evaluate(key => localStorage.getItem(key), key);
    const ready = () => page.waitForFunction(() => {
      const audio = document.querySelector('audio');
      return audio.readyState >= 2 && !audio.seeking;
    });
    const start = () => page.locator('#commuteStart').click();
    await page.goto(url + '?material=it-passport');
    const progressValue = '{"favorites":["kpi"],"learned":["qcd"]}';
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [progress, progressValue]);
    await page.selectOption('#commuteRate', '1.25');
    await start();
    await ready();
    await page.evaluate(() => {handlers.pause(); handlers.seekto({seekTime: 42.123});});
    await ready();
    const original = await raw(quickKey);
    const settings = await raw(quickSettings);
    assert.match(JSON.parse(original).sourceId, /^all$/);

    await page.locator('#commuteExpansions').click();
    await page.waitForURL('**/*format=expansions');
    assert.match(await page.locator('#commuteIntro').textContent(), /全9章・48語.*全章連続/);
    assert.ok(await page.locator('#commuteScope').isHidden());
    assert.ok(await page.locator('#commuteOrderField').isHidden());
    assert.ok(await page.locator('#commuteContinue').isDisabled());
    assert.equal(await page.inputValue('#commuteRate'), '1');
    assert.equal(await raw(quickKey), original);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    await page.selectOption('#commuteRate', '1.5');
    await start();
    await ready();
    await page.evaluate(() => handlers.pause());
    await page.waitForFunction(() => navigator.mediaSession.metadata.title === 'KPI');
    const audio = page.locator('audio');
    assert.match(await audio.getAttribute('src'), /it-passport-strategy-expansions\.mp3$/);
    assert.equal(await audio.evaluate(a => a.playbackRate), 1.5);
    const cues = await page.evaluate(() => IT_PASSPORT_STRATEGY_EXPANSIONS.sources[0].cues);
    assert.deepEqual(cues.map(cue => cue.termId), ['kpi', 'kgi', 'csf', 'swot', 'pdca']);
    for (const [index, name] of ['KGI', 'CSF', 'SWOT分析', 'PDCA'].entries()) {
      await page.evaluate(() => handlers.nexttrack());
      await ready();
      assert.equal(await page.locator('#commuteTerm').textContent(), name);
      assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - cues[index + 1].start) < 0.01);
    }
    await page.evaluate(() => handlers.previoustrack());
    await ready();
    assert.equal(await page.locator('#commuteTerm').textContent(), 'SWOT分析');
    const preview = await raw(previewKey);
    assert.equal(JSON.parse(preview).termId, 'swot');
    assert.equal(await raw(quickKey), original);
    assert.equal(await raw(quickSettings), settings);

    await page.locator('#commuteQuick').click();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - 42.123) < 0.002);
    assert.equal(await audio.evaluate(a => a.playbackRate), 1.25);
    assert.equal(await raw(quickKey), original);
    assert.equal(await raw(previewKey), preview);
    await page.reload();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - 42.123) < 0.002);
    assert.equal(await raw(quickKey), original);
    await page.locator('#commuteExpansions').click();
    await ready();
    await page.reload();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - cues[3].start) < 0.01);
    assert.equal(await audio.evaluate(a => a.playbackRate), 1.5);
    assert.equal(await raw(previewKey), preview);
    assert.equal(await raw(progress), progressValue);

    await page.selectOption('#commuteRepeat', 'repeat');
    await start();
    await ready();
    assert.ok(await audio.evaluate(a => a.loop));
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.waitForFunction(() => document.querySelector('audio').currentTime < 2);
    await page.selectOption('#commuteRepeat', 'once');
    await start();
    await ready();
    assert.equal(await audio.evaluate(a => a.loop), false);
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.getByText('5語の再生が終わりました。').waitFor();
    assert.equal(JSON.parse(await raw(previewKey)).position, 0);

    // Seed the original published checkpoint format and verify it is read in place.
    await page.goto(url + '?material=it-passport&format=expansions&chapter=project');
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [previewKey, preview]);
    const chapters = page.locator('#commuteExpansionChapter');
    const chooseChapter = async id => {
      await chapters.selectOption(id);
      await page.waitForURL('**/*chapter=' + id);
    };
    assert.deepEqual(await chapters.locator('option').evaluateAll(options => options.map(option => option.value)),
      ['all', 'strategy', 'project', 'security', 'business-analysis', 'finance-strategy', 'systems-law',
        'management', 'technology-basics', 'technology-network']);
    assert.equal(await chapters.inputValue(), 'project');
    assert.equal(JSON.parse(await raw(chapterKey)), 'project');
    assert.ok(await page.locator('#commuteContinue').isDisabled());
    assert.ok(await page.locator('#commuteScope').isHidden());
    assert.ok(await page.locator('#commuteOrderField').isHidden());
    assert.match(await page.locator('#commuteEstimate').textContent(), /^2語/);
    await page.selectOption('#commuteRate', '2');
    await start();
    await ready();
    await page.evaluate(() => handlers.pause());
    assert.match(await audio.getAttribute('src'), /it-passport-project-expansions\.mp3$/);
    const project = await page.evaluate(() => IT_PASSPORT_PROJECT_EXPANSIONS);
    assert.deepEqual(project.cues.map(cue => cue.termId), ['wbs', 'qcd']);
    assert.ok(Math.abs(await audio.evaluate(a => a.duration) - project.duration) < 0.06);
    assert.equal(await audio.evaluate(a => a.playbackRate), 2);
    assert.equal(await page.locator('#commuteTerm').textContent(), 'WBS');
    await page.evaluate(() => handlers.nexttrack());
    await ready();
    assert.equal(await page.locator('#commuteTerm').textContent(), 'QCD');
    assert.equal(await page.evaluate(() => navigator.mediaSession.metadata.title), 'QCD');
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - project.cues[1].start) < 0.01);
    await page.evaluate(() => handlers.previoustrack());
    await ready();
    assert.equal(await page.locator('#commuteTerm').textContent(), 'WBS');
    await page.evaluate(() => handlers.seekto({seekTime: 18.234}));
    await ready();
    const projectCheckpoint = await raw(projectKey);
    assert.equal(JSON.parse(projectCheckpoint).termId, 'qcd');
    assert.equal(await raw(previewKey), preview);

    await chooseChapter('strategy');
    await ready();
    await page.reload();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - JSON.parse(preview).position) < 0.01);
    assert.equal(await raw(previewKey), preview);
    await chooseChapter('project');
    await ready();
    await page.locator('#commuteQuick').click();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - 42.123) < 0.002);
    await page.locator('#commuteExpansions').click();
    await ready();
    await page.reload();
    await ready();
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - 18.234) < 0.002);
    assert.equal(await raw(projectKey), projectCheckpoint);
    assert.equal(await raw(previewKey), preview);
    assert.equal(await raw(quickSettings), settings);
    assert.equal(await raw(progress), progressValue);

    await page.selectOption('#commuteRepeat', 'repeat');
    await start();
    await ready();
    assert.ok(await audio.evaluate(a => a.loop));
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.waitForFunction(() => document.querySelector('audio').currentTime < 2);
    await page.selectOption('#commuteRepeat', 'once');
    await start();
    await ready();
    assert.equal(await audio.evaluate(a => a.loop), false);
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.getByText('2語の再生が終わりました。').waitFor();
    assert.equal(JSON.parse(await raw(projectKey)).position, 0);
    assert.equal(await raw(previewKey), preview);
    assert.equal(await raw(quickKey), original);
    const sessionKeys = new Map();
    const additions = await page.evaluate(() => IT_PASSPORT_ADDITIONAL_EXPANSIONS.map(source => ({
      ...source, names: source.cues.map(cue => TERMS.find(term => term.id === cue.termId).name)
    })));
    for (const source of additions) {
      const [id] = source.chapterIds;
      await chooseChapter(id);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.ok(await page.locator('#commuteContinue').isDisabled());
      await page.selectOption('#commuteRate', '1.25');
      await page.selectOption('#commuteRepeat', 'repeat');
      await start();
      await ready();
      assert.ok((await audio.getAttribute('src')).includes(source.file));
      assert.equal(await audio.evaluate(a => a.playbackRate), 1.25);
      assert.ok(await audio.evaluate(a => a.loop));
      assert.ok(Math.abs(await audio.evaluate(a => a.duration) - source.duration) < 0.06);
      assert.equal(await page.locator('#commuteTerm').textContent(), source.names[0]);
      if (source.cues.length > 1) {
        await audio.evaluate((a, time) => {a.currentTime = time;}, source.cues[1].start - 0.15);
        await page.waitForFunction(name => navigator.mediaSession.metadata.title === name, source.names[1]);
      }
      await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
      await page.waitForFunction(() => document.querySelector('audio').currentTime < 2);
      await page.evaluate(() => handlers.pause());
      const last = source.cues.at(-1);
      await page.evaluate(time => handlers.seekto({seekTime: time}), last.start + 0.25);
      await ready();
      assert.equal(await page.locator('#commuteTerm').textContent(), source.names.at(-1));
      const key = previewKey + '-' + id;
      sessionKeys.set(id, await raw(key));
      assert.equal(JSON.parse(sessionKeys.get(id)).termId, last.termId);
    }
    for (const [id, checkpoint] of sessionKeys) {
      await chooseChapter(id);
      await ready();
      await page.reload();
      await ready();
      assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - JSON.parse(checkpoint).position) < 0.01);
      assert.equal(await raw(previewKey + '-' + id), checkpoint);
      assert.equal(await audio.evaluate(a => a.playbackRate), 1.25);
    }
    await chooseChapter('all');
    assert.equal(await chapters.locator('option:checked').textContent(), '全章連続（48語）');
    assert.match(await page.locator('#commuteEstimate').textContent(), /^48語/);
    assert.ok(await page.locator('#commuteContinue').isDisabled());
    assert.ok(await page.locator('#commuteOrderField').isHidden());
    await page.selectOption('#commuteRate', '1.5');
    await page.selectOption('#commuteRepeat', 'repeat');
    await start();
    await ready();
    const fullAsset = await page.evaluate(() => IT_PASSPORT_ALL_EXPANSIONS);
    const fullSrc = await audio.getAttribute('src');
    assert.ok(fullSrc.includes(fullAsset.file));
    assert.ok(Math.abs(await audio.evaluate(a => a.duration) - fullAsset.duration) < 0.06);
    assert.equal(await audio.evaluate(a => a.playbackRate), 1.5);
    assert.ok(await audio.evaluate(a => a.loop));
    const boundaries = await page.evaluate(() => IT_PASSPORT_ALL_EXPANSIONS.cues
      .filter((cue, i, cues) => i && cue.chapterId !== cues[i - 1].chapterId)
      .map(cue => ({
        start: cue.start, title: TERMS.find(term => term.id === cue.termId).name,
        chapter: MATERIAL.chapters.find(chapter => chapter.id === cue.chapterId).title
      })));
    assert.equal(boundaries.length, 8);
    for (const {start: at, title, chapter} of boundaries) {
      await audio.evaluate((a, time) => {a.currentTime = time;}, at - 0.2);
      await page.waitForFunction(name => navigator.mediaSession.metadata.title === name, title);
      assert.equal(await page.locator('#commuteChapter').textContent(), chapter);
      assert.equal(await page.evaluate(() => navigator.mediaSession.metadata.album), chapter);
      assert.equal(await audio.getAttribute('src'), fullSrc);
    }
    await page.evaluate(() => handlers.pause());
    const lastBoundary = boundaries.at(-1);
    await page.evaluate(() => handlers.previoustrack());
    await ready();
    assert.notEqual(await page.locator('#commuteChapter').textContent(), lastBoundary.chapter);
    await page.evaluate(() => handlers.nexttrack());
    await ready();
    assert.equal(await page.locator('#commuteChapter').textContent(), lastBoundary.chapter);
    const allKey = previewKey + '-all';
    const allCheckpoint = await raw(allKey);
    await chooseChapter('technology-network');
    await ready();
    assert.equal(await raw(previewKey + '-technology-network'), sessionKeys.get('technology-network'));
    await chooseChapter('all');
    await ready();
    await page.locator('#commuteQuick').click();
    await ready();
    assert.equal(await raw(quickKey), original);
    await page.locator('#commuteExpansions').click();
    await ready();
    await page.reload();
    await ready();
    assert.equal(await chapters.inputValue(), 'all');
    assert.equal(await raw(allKey), allCheckpoint);
    assert.ok(Math.abs(await audio.evaluate(a => a.currentTime) - JSON.parse(allCheckpoint).position) < 0.01);
    assert.equal(await audio.evaluate(a => a.playbackRate), 1.5);
    assert.ok(await audio.evaluate(a => a.loop));
    await page.locator('#commuteContinue').click();
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.waitForFunction(() => document.querySelector('audio').currentTime < 2);
    await page.selectOption('#commuteRepeat', 'once');
    await start();
    await ready();
    await audio.evaluate(a => {a.currentTime = a.duration - 0.15;});
    await page.getByText('48語の再生が終わりました。').waitFor();
    assert.equal(JSON.parse(await raw(allKey)).position, 0);
    for (const [id, checkpoint] of sessionKeys) assert.equal(await raw(previewKey + '-' + id), checkpoint);
    assert.equal(await raw(previewKey), preview);
    assert.equal(await raw(quickKey), original);
    assert.equal(JSON.parse(await raw(projectKey)).position, 0);
    assert.equal(await raw(progress), progressValue);
    assert.deepEqual(errors, []);
    console.log('Expansion playback passed: nine chapters and the full track, eight chapter boundaries, Media Session, speed, loop, completion and isolated checkpoints.');
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
