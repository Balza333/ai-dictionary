// Run with Playwright installed, or set PLAYWRIGHT_PATH and CHROME_PATH.
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const root = path.resolve(__dirname, '..');
const local = (file, query = '') => pathToFileURL(path.join(root, file)).href + query;

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      if (location.protocol !== 'file:') return;
      if (location.pathname.endsWith('/index.html') && localStorage.getItem('ai-dictionary-progress-v1') === null) {
        localStorage.setItem('ai-dictionary-progress-v1', JSON.stringify({favorites: ['term-13'], learned: ['term-1']}));
      }
      if (location.pathname.endsWith('/commute.html') && localStorage.getItem('ai-dictionary-commute-v2') === null) {
        localStorage.setItem('ai-dictionary-commute-v2', JSON.stringify({position: 42, rate: '1.5'}));
      }
    });
    await page.goto(local('index.html'));
    assert.equal(await page.locator('#cards article').count(), 38);
    assert.equal(await page.locator('#term-13 [data-action=favorites]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#term-1 [data-action=learned]').getAttribute('aria-pressed'), 'true');
    await page.locator('#term-13 [data-action=favorites]').click();
    assert.equal(await page.locator('a.map-entry').first().getAttribute('data-material-page'), 'commute.html');
    assert.ok((await page.locator('#materialSelect').boundingBox()).height >= 44);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    await page.selectOption('#materialSelect', 'it-passport');
    await page.waitForURL('**/index.html?material=it-passport');
    assert.equal(await page.locator('#cards article').count(), 100);
    await page.locator('#quizStart').click();
    assert.equal(await page.locator('#quizOptions button').count(), 4);
    await page.locator('#quizExit').click();
    assert.equal(await page.locator('#favCount').textContent(), '0');
    await page.locator('#kpi [data-action=favorites]').click();
    await page.locator('#kpi [data-action=learned]').click();
    await page.goto(local('index.html'));
    assert.equal(await page.inputValue('#materialSelect'), 'it-passport');
    assert.equal(await page.locator('#kpi [data-action=learned]').getAttribute('aria-pressed'), 'true');
    const expansions = new Map([
      ['kpi', 'Key Performance Indicator'], ['kgi', 'Key Goal Indicator'],
      ['csf', 'Critical Success Factors'], ['swot', 'Strength, Weakness, Opportunity, Threat'],
      ['pdca', 'Plan–Do–Check–Act'], ['wbs', 'Work Breakdown Structure'], ['qcd', 'Quality, Cost, Delivery']
    ]);
    const hiddenNames = new Map([
      ['gantt', 'Gantt chart'], ['critical-path', 'Critical path'], ['stakeholder', 'Stakeholder'],
      ['confidentiality', 'Confidentiality'], ['integrity', 'Integrity'], ['availability', 'Availability'],
      ['phishing', 'Phishing']
    ]);
    for (const [id, name] of [...expansions, ...hiddenNames]) {
      const label = page.locator('#' + id + ' .english');
      assert.equal(await label.textContent(), expansions.has(id) ? name : '');
      assert.equal(await label.isVisible(), expansions.has(id));
      await page.locator('#search').fill(name);
      assert.ok(await page.locator('#' + id).isVisible());
      await page.locator('#search').clear();
    }
    await page.locator('#search').fill('SWOT analysis');
    assert.ok(await page.locator('#swot').isVisible());
    await page.locator('#search').fill('重要業績評価指標');
    assert.equal(await page.locator('#cards article').count(), 1);
    await page.locator('#kpi a').click();
    assert.equal(await page.locator('#detailName').textContent(), 'KPI');
    assert.equal(await page.locator('#detailTranslation').textContent(), '重要業績評価指標');
    assert.equal(await page.locator('#detailEnglish').textContent(), 'Key Performance Indicator');
    assert.ok(await page.locator('#detailEnglish').isVisible());
    assert.ok(await page.locator('#detailRich').isHidden());
    await page.locator('[data-mode=full]').click();
    assert.equal(await page.locator('.word-parts dt').count(), 3);
    assert.ok(await page.locator('#detailEnglish').isVisible());
    assert.match(await page.locator('#detailRich').textContent(), /メールの送信件数/);
    const player = page.getByLabel('KPIの発音試聴');
    await player.evaluate(audio => audio.play());
    assert.ok(await player.evaluate(audio => audio.duration > 0 && !audio.paused));
    await player.evaluate(audio => audio.pause());
    await page.waitForFunction(() => document.querySelector('#detailRich img')?.naturalWidth > 0);
    await page.reload();
    assert.ok(await page.locator('#detailRich').isVisible());
    for (const [id, englishName] of [...expansions, ...hiddenNames]) {
      await page.goto(local('detail.html', '?material=it-passport&term=' + id));
      for (const mode of ['quick', 'full']) {
        await page.locator('[data-mode=' + mode + ']').click();
        assert.equal(await page.locator('#detailEnglish').textContent(), expansions.has(id) ? englishName : '');
        assert.equal(await page.locator('#detailEnglish').isVisible(), expansions.has(id));
      }
      const pronunciation = page.locator('audio');
      assert.equal(await pronunciation.count(), expansions.has(id) ? 1 : 0);
      if (expansions.has(id)) {
        assert.equal(await pronunciation.getAttribute('src'), 'commute-media/' + id + '-pronunciation.mp3');
        await pronunciation.evaluate(player => player.play());
        assert.ok(await pronunciation.evaluate(player => player.duration > 0));
        await pronunciation.evaluate(player => player.pause());
      }
    }
    await page.goto(local('pronunciation-preview.html'));
    assert.deepEqual(await page.locator('#previewTerm option').evaluateAll(options => options.map(option => option.value)), [...expansions.keys()]);
    const sequence = page.locator('#previewPlayer');
    await sequence.evaluate(player => player.play());
    for (const id of expansions.keys()) {
      await page.waitForFunction(termId => {
        const player = document.getElementById('previewPlayer');
        return document.getElementById('previewTerm').value === termId && !player.paused && player.readyState >= 2;
      }, id);
      await sequence.evaluate(player => {player.currentTime = player.duration - 0.12;});
    }
    await page.getByText('最後の試聴音声まで再生しました。').waitFor();
    const previewChapters = {
      security: ['mfa'],
      'business-analysis': ['csr', 'bcp', 'bcm', 'ooda', 'dx'],
      'finance-strategy': ['roe', 'roa', 'ppm', 'four-p', 'crm', 'scm'],
      'systems-law': ['erp', 'bpr', 'bpm', 'rfi', 'rfp'],
      management: ['devops', 'itil', 'sla', 'slm', 'rto', 'rpo'],
      'technology-basics': ['xor', 'cpu', 'gpu', 'ram', 'rom', 'raid', 'mtbf', 'mttr'],
      'technology-network': ['saas', 'paas', 'iaas', 'rdb', 'sql', 'tcp-ip', 'dns', 'dhcp', 'http', 'vpn']
    };
    for (const [chapter, ids] of Object.entries(previewChapters)) {
      await page.selectOption('#previewChapter', chapter);
      assert.deepEqual(await page.locator('#previewTerm option').evaluateAll(options => options.map(option => option.value)), ids);
      for (const id of ids) {
        await page.selectOption('#previewTerm', id);
        assert.equal(await sequence.getAttribute('src'), 'commute-media/' + id + '-pronunciation.mp3');
        assert.match(await page.locator('#previewDetail').getAttribute('href'), new RegExp('term=' + id + '$'));
        await sequence.evaluate(player => player.play());
        assert.ok(await sequence.evaluate(player => player.duration > 0 && !player.paused));
        await sequence.evaluate(player => player.pause());
      }
    }
    await page.selectOption('#previewChapter', 'business-analysis');
    await sequence.evaluate(player => player.play());
    await sequence.evaluate(player => {player.currentTime = player.duration - 0.12;});
    await page.waitForFunction(() => document.getElementById('previewTerm').value === 'bcp');
    await page.selectOption('#previewTerm', 'dx');
    await sequence.evaluate(player => player.play());
    await sequence.evaluate(player => {player.currentTime = player.duration - 0.12;});
    await page.getByText('最後の試聴音声まで再生しました。').waitFor();
    assert.equal(await page.inputValue('#previewTerm'), 'dx');
    await page.goto(local('index.html', '?material=it-passport'));
    const added = [
      ["csr", "Corporate Social Responsibility"],
      ["bcp", "Business Continuity Plan"],
      ["bcm", "Business Continuity Management"],
      ["ooda", "Observe, Orient, Decide, Act"],
      ["dx", "Digital Transformation"],
      ["roe", "Return on Equity"],
      ["roa", "Return on Assets"],
      ["ppm", "Product Portfolio Management"],
      ["four-p", "Product, Price, Place, Promotion"],
      ["crm", "Customer Relationship Management"],
      ["scm", "Supply Chain Management"],
      ["erp", "Enterprise Resource Planning"],
      ["bpr", "Business Process Reengineering"],
      ["bpm", "Business Process Management"],
      ["rfi", "Request for Information"],
      ["rfp", "Request for Proposal"],
      ["devops", "Development, Operations"],
      ["itil", "Information Technology Infrastructure Library"],
      ["sla", "Service Level Agreement"],
      ["slm", "Service Level Management"],
      ["rto", "Recovery Time Objective"],
      ["rpo", "Recovery Point Objective"],
      ["xor", "Exclusive OR"],
      ["cpu", "Central Processing Unit"],
      ["gpu", "Graphics Processing Unit"],
      ["ram", "Random Access Memory"],
      ["rom", "Read-Only Memory"],
      ["raid", "Redundant Array of Independent Disks"],
      ["mtbf", "Mean Time Between Failures"],
      ["mttr", "Mean Time To Repair"],
      ["saas", "Software as a Service"],
      ["paas", "Platform as a Service"],
      ["iaas", "Infrastructure as a Service"],
      ["rdb", "Relational Database"],
      ["sql", "Structured Query Language"],
      ["tcp-ip", "Transmission Control Protocol / Internet Protocol"],
      ["dns", "Domain Name System"],
      ["dhcp", "Dynamic Host Configuration Protocol"],
      ["http", "Hypertext Transfer Protocol"],
      ["vpn", "Virtual Private Network"],
      ["mfa", "Multi-factor Authentication"]
    ];
    for (const [id, name] of added) {
      await page.locator('#search').fill(name);
      assert.equal(await page.locator('#' + id + ' .english').textContent(), name);
    }
    for (const [id, alias] of [['mfa', 'MFA'], ['xor', 'XOR']]) {
      await page.locator('#search').fill(alias);
      assert.match(await page.locator('#' + id + ' h3').textContent(), new RegExp(alias));
    }
    for (const [id, name] of added) {
      await page.goto(local('detail.html', '?material=it-passport&term=' + id));
      for (const mode of ['quick', 'full']) {
        await page.locator('[data-mode=' + mode + ']').click();
        assert.equal(await page.locator('#detailEnglish').textContent(), name);
        assert.ok(await page.locator('#detailEnglish').isVisible());
      }
      assert.equal(await page.locator('audio').getAttribute('src'), 'commute-media/' + id + '-pronunciation.mp3');
    }
    await page.goto(local('index.html', '?material=it-passport'));
    assert.equal(await page.locator('#kpi [data-action=favorites]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#kpi [data-action=learned]').getAttribute('aria-pressed'), 'true');
    await page.goto(local('detail.html', '?material=it-passport&term=swot'));
    assert.ok(await page.locator('#detailTranslation').isHidden());
    assert.equal(await page.locator('#detailRich img, #detailRich .word-parts').count(), 0);
    await page.goto(local('detail.html', '?material=it-passport&term=mtbf'));
    assert.equal(await page.locator('#detailEnglish').textContent(), 'Mean Time Between Failures');
    assert.ok(await page.locator('#detailEnglish').isVisible());
    assert.match(await page.locator('#detailDescription').textContent(), /修復した後/);
    assert.equal(await page.locator('#detailRich a[href*="term=mttr"]').count(), 1);

    await page.goto(local('map.html', '?material=it-passport&term=qcd'));
    assert.equal(await page.locator('#mapTermName').textContent(), 'QCD');
    await page.locator('#mapOverview').click();
    assert.equal(await page.locator('.map-node').count(), 100);
    assert.equal(await page.locator('.map-cluster').count(), 9);
    await page.goto(local('map.html', '?term=term-13'));
    assert.equal(await page.locator('#mapTermName').textContent(), 'RAG');
    await page.goto(local('detail.html', '?term=term-13'));
    assert.equal(await page.locator('#detailName').textContent(), 'RAG');
    assert.ok(await page.locator('#detailEnglish').isVisible());
    await page.locator('[data-mode=quick]').click();
    assert.ok(await page.locator('#detailEnglish').isHidden());

    await page.goto(local('audio.html', '?material=it-passport'));
    assert.equal(await page.locator('#audioCategory option').count(), 10);
    await page.selectOption('#audioExamples', 'on');
    await page.reload();
    assert.equal(await page.inputValue('#audioExamples'), 'on');
    await page.goto(local('audio.html'));
    assert.equal(await page.inputValue('#audioExamples'), 'off');
    await page.goto(local('commute.html', '?material=it-passport'));
    assert.match(await page.locator('#commuteIntro').textContent(), /コハク/);
    assert.equal(await page.locator('#commuteChapters input').count(), 9);
    assert.equal(await page.locator('audio').getAttribute('src'), null);
    await page.goto(local('commute.html'));
    await page.waitForFunction(() => {
      const audio = document.querySelector('audio');
      return audio.readyState >= 2 && !audio.seeking && Math.abs(audio.currentTime - 42) < 0.1;
    });
    assert.equal(await page.locator('audio').evaluate(audio => audio.playbackRate), 1.5);
    await page.locator('audio').evaluate(audio => audio.play());
    await page.waitForFunction(() => document.querySelector('audio').currentTime > 42.1);
    await page.goto(local('index.html', '?material=ai-dictionary'));
    assert.equal(await page.locator('#favCount').textContent(), '0');
    assert.equal(await page.locator('#learnedCount').textContent(), '1');

    // Supply a registered one-term, no-edge fixture without editing the actual catalog.
    await page.route('https://learning.test/**', async route => {
      const name = new URL(route.request().url()).pathname.slice(1);
      const content = fs.readFileSync(path.join(root, name), 'utf8');
      const fixture = "\nMATERIALS.push({id:'small', title:'小教材', categories:['確認'], chapters:[], terms:[{id:'one', name:'例題', category:'確認', definition:'一問だけ。'}]});";
      const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css'};
      await route.fulfill({contentType: types[path.extname(name)] + '; charset=utf-8',
        body: content + (name === 'materials/catalog.js' ? fixture : '')});
    });
    await page.goto('https://learning.test/index.html?material=small');
    await page.locator('#quizStart').click();
    assert.equal(await page.locator('#quizOptions button').count(), 1);
    await page.locator('#quizOptions button').click();
    await page.locator('#quizNext').click();
    assert.equal(await page.locator('#quizAccuracy').textContent(), '100%');
    await page.goto('https://learning.test/map.html?material=small');
    await page.locator('#mapOverview').click();
    assert.equal(await page.locator('.map-node').count(), 1);
    assert.match(await page.locator('#mapCount').textContent(), /0本/);
    await page.goto('https://learning.test/commute.html?material=small');
    assert.match(await page.locator('#commuteIntro').textContent(), /準備中/);
    assert.equal(await page.locator('audio').getAttribute('src'), null);
    assert.deepEqual(errors, []);
    console.log('Platform browser tests passed: local mobile layout, material selection, migration, detail modes, scoped routes, audio resume, one-term quiz and map.');
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
