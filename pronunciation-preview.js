(() => {
  const terms = IT_PASSPORT_MATERIAL.terms.filter(term =>
    term.englishDisplay === 'expansion' && term.pronunciationPreview);
  const chapter = document.getElementById('previewChapter');
  const selection = document.getElementById('previewTerm');
  const player = document.getElementById('previewPlayer');
  const status = document.getElementById('previewStatus');
  const english = document.getElementById('previewEnglish');
  const detail = document.getElementById('previewDetail');

  const groups = [{id: 'first', title: '初回の略語', terms: terms.filter(term => !term.previewNarration)}];
  for (const {id, title} of IT_PASSPORT_MATERIAL.chapters) {
    const chapterTerms = terms.filter(term => term.chapterId === id && term.previewNarration);
    if (chapterTerms.length) groups.push({id, title, terms: chapterTerms});
  }
  for (const group of groups) {
    chapter.add(new Option(group.title + '（' + group.terms.length + '語）', group.id));
  }
  let activeTerms;
  function selectChapter() {
    activeTerms = groups[chapter.selectedIndex].terms;
    selection.replaceChildren(...activeTerms.map(term => {
      const name = term.abbreviation && term.abbreviation !== term.name
        ? term.name + '（' + term.abbreviation + '）' : term.name;
      return new Option(name, term.id);
    }));
    if (activeTerms.length) load();
  }
  function load() {
    const term = activeTerms[selection.selectedIndex];
    status.textContent = '';
    english.textContent = term.english;
    detail.href = 'detail.html?' + new URLSearchParams({material: IT_PASSPORT_MATERIAL.id, term: term.id});
    player.src = term.pronunciationPreview;
  }
  chapter.addEventListener('change', selectChapter);
  selection.addEventListener('change', load);
  player.addEventListener('ended', () => {
    if (selection.selectedIndex === activeTerms.length - 1) {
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
  selectChapter();
})();
