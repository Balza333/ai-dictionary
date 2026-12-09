(() => {
  const get = id => document.getElementById(id);
  const materialId = IT_PASSPORT_MATERIAL.id;
  const storageKey = 'abbreviation-card-mastery';
  const labels = {weak: '苦手', mastered: '覚えた', unseen: '未学習'};
  const mode = get('cardMode');
  const field = get('cardField');
  const button = get('flashcard');
  const audio = get('flashcardAudio');
  const playAudio = get('cardPlayAudio');
  const audioFeedback = get('cardAudioFeedback');
  const previous = get('cardPrev');
  const next = get('cardNext');
  const restart = get('cardRestart');
  let stored;
  try {stored = LEARNING_STORAGE.read(materialId, storageKey);} catch { /* A malformed record is ignored. */ }
  const mastery = Object.assign(Object.create(null),
    stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {});
  const stateOf = id => mastery[id] === 'weak' || mastery[id] === 'mastered' ? mastery[id] : 'unseen';
  let deck = [];
  let index = 0;
  let revealed = false;

  const inField = card => field.value === 'all' || card.field === field.value;
  function start() {
    deck = ABBREVIATION_CARDS.filter(card => inField(card) &&
      (mode.value !== 'weak' || stateOf(card.id) === 'weak'));
    if (mode.value === 'shuffle' || mode.value === 'check') {
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
    }
    if (mode.value === 'check') deck = deck.slice(0, 10);
    move(0);
  }

  function render() {
    const current = deck[index];
    const counts = {unseen: 0, weak: 0, mastered: 0};
    ABBREVIATION_CARDS.filter(inField).forEach(card => counts[stateOf(card.id)]++);
    get('cardSummary').textContent = Object.entries(counts).map(([state, count]) => labels[state] + ' ' + count).join('・');
    get('cardPosition').textContent = current ? (index + 1) + ' / ' + deck.length + ' 枚・' + labels[stateOf(current.id)] : '';
    button.hidden = !current;
    get('cardAudioControls').hidden = !current || !revealed;
    get('cardRatings').hidden = !current || !revealed;
    previous.disabled = index === 0;
    next.disabled = !current;
    const message = get('cardMessage');
    message.hidden = Boolean(current);
    restart.hidden = Boolean(current) || !deck.length;
    if (!current) {
      message.textContent = deck.length ? 'このセットは終了です。' :
        mode.value === 'weak' ? '苦手カードはありません。' : '学習できるカードはありません。';
      return;
    }
    button.dataset.cardId = current.id;
    button.setAttribute('aria-expanded', String(revealed));
    get('cardName').textContent = current.name;
    get('cardAnswer').hidden = !revealed;
    get('cardEnglish').textContent = current.english;
    const translation = get('cardTranslation');
    translation.textContent = current.translation ?? '';
    translation.hidden = !current.translation;
    get('cardMeaning').textContent = current.definition;
    get('cardHint').textContent = revealed ? 'タップで表面に戻る' : 'タップで答えを見る';
  }

  function move(to, focus = false) {
    stopAudio();
    index = to;
    revealed = false;
    render();
    if (focus) (deck[index] ? button : restart.hidden ? mode : restart).focus();
  }

  function stopAudio() {
    if (audio.hasAttribute('src')) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    audioFeedback.textContent = '';
    playAudio.textContent = '音声を聞く';
  }

  function rate(value) {
    const current = deck[index];
    if (!current || !revealed) return;
    // Merge with evaluations from other tabs without changing other learning records.
    try {
      const latest = LEARNING_STORAGE.read(materialId, storageKey);
      if (latest && typeof latest === 'object' && !Array.isArray(latest)) Object.assign(mastery, latest);
    } catch { /* Keep evaluations from this page. */ }
    mastery[current.id] = value;
    try {
      LEARNING_STORAGE.write(materialId, storageKey, mastery);
      get('cardSaveError').hidden = true;
    } catch {get('cardSaveError').hidden = false;}
    if (mode.value === 'weak' && value === 'mastered') {
      deck.splice(index, 1);
      move(index, true);
    } else {
      move(index + 1, true);
    }
  }

  mode.addEventListener('change', start);
  field.addEventListener('change', start);
  restart.addEventListener('click', () => {start(); if (!button.hidden) button.focus();});
  button.addEventListener('click', () => {
    revealed = !revealed;
    if (!revealed) stopAudio();
    render();
  });
  playAudio.addEventListener('click', () => {
    const current = deck[index];
    if (!current || !revealed) return;
    if (!audio.paused) {
      stopAudio();
      return;
    }
    audioFeedback.textContent = '';
    audio.src = current.audio;
    playAudio.textContent = '音声を止める';
    audio.play().catch(error => {
      if (error.name === 'AbortError' || !revealed || deck[index] !== current) return;
      playAudio.textContent = '音声を聞く';
      audioFeedback.textContent = '音声を再生できませんでした。';
    });
  });
  audio.addEventListener('ended', stopAudio);
  window.addEventListener('pagehide', stopAudio);
  previous.addEventListener('click', () => move(index - 1));
  next.addEventListener('click', () => move(index + 1));
  get('cardWeak').addEventListener('click', () => rate('weak'));
  get('cardMastered').addEventListener('click', () => rate('mastered'));
  start();
})();
