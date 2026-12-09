(() => {
  const get = id => document.getElementById(id);
  const cards = ABBREVIATION_CARDS.filter(card => card.id.startsWith('card-'));
  const scope = get('cardAudioField');
  const selection = get('cardAudioTerm');
  const audio = get('cardAudioPlayer');
  const status = get('cardAudioStatus');
  let active = [];

  for (const [id, name] of [['all', '全分野'], ['strategy', 'ストラテジ'],
    ['management', 'マネジメント'], ['technology', 'テクノロジ']]) {
    const count = cards.filter(card => id === 'all' || card.field === id).length;
    scope.add(new Option(name + '（' + count + '語）', id));
  }

  function load() {
    const card = active[selection.selectedIndex];
    get('cardAudioEnglish').textContent = card.english;
    get('cardAudioTranslation').textContent = card.translation;
    get('cardAudioDefinition').textContent = card.definition;
    audio.src = card.audio;
    status.textContent = (selection.selectedIndex + 1) + ' / ' + active.length + '語';
  }
  function selectField() {
    active = cards.filter(card => scope.value === 'all' || card.field === scope.value);
    selection.replaceChildren(...active.map(card => new Option(card.name, card.id)));
    load();
  }

  scope.addEventListener('change', selectField);
  selection.addEventListener('change', load);
  audio.addEventListener('ended', () => {
    if (selection.selectedIndex + 1 === active.length) {
      status.textContent = '選んだ範囲の再生が終わりました。';
      return;
    }
    selection.selectedIndex++;
    load();
    audio.play().catch(error => {
      if (error.name !== 'AbortError') status.textContent = '再生を押すと、選択中の語から続けられます。';
    });
  });
  audio.addEventListener('error', () => {status.textContent = '音声を読み込めませんでした。';});
  selectField();
})();
