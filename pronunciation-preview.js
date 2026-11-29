(() => {
  const terms = IT_PASSPORT_MATERIAL.terms.filter(term =>
    term.englishDisplay === 'expansion' && term.pronunciationPreview);
  const selection = document.getElementById('previewTerm');
  const player = document.getElementById('previewPlayer');
  const status = document.getElementById('previewStatus');
  const english = document.getElementById('previewEnglish');
  const detail = document.getElementById('previewDetail');

  for (const term of terms) {
    const option = document.createElement('option');
    option.value = term.id;
    option.textContent = term.name;
    selection.append(option);
  }
  function load() {
    const term = terms[selection.selectedIndex];
    status.textContent = '';
    english.textContent = term.english;
    detail.href = 'detail.html?' + new URLSearchParams({material: IT_PASSPORT_MATERIAL.id, term: term.id});
    player.src = term.pronunciationPreview;
  }
  selection.addEventListener('change', load);
  player.addEventListener('ended', () => {
    if (selection.selectedIndex === terms.length - 1) {
      status.textContent = '最後の試聴音声まで再生しました。';
      return;
    }
    selection.selectedIndex++;
    load();
    player.play().catch(error => {
      if (error.name !== 'AbortError') status.textContent = '再生ボタンを押すと、選択中の語から続けられます。';
    });
  });
  player.addEventListener('error', () => {status.textContent = '試聴音声を読み込めませんでした。';});
  if (terms.length) load();
})();
