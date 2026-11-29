// 既存のTERMSを使うクイズ。辞典の保存データは変更しません。
(() => {
  const get = id => document.getElementById(id);
  const QUESTION_COUNT = 10;
  const mascot = get('quizMascot');
  const mascotImages = Object.fromEntries(Object.entries({
    idle: 'assets/chappie/idle.webp',
    correct: 'assets/chappie/correct.webp',
    incorrect: 'assets/chappie/incorrect.webp'
  }).map(([state, path]) => {
    const image = new Image();
    image.alt = '';
    image.addEventListener('error', () => image.remove());
    image.src = path;
    return [state, image];
  }));
  let questions = [];
  let current = 0;
  let score = 0;
  let answered = false;
  let playing = false;

  function showMascot(state) {
    const image = mascotImages[state];
    const failed = image.complete && !image.naturalWidth;
    // Only collapse the slot at a question boundary. A late error removes just the image.
    if (state === 'idle') mascot.hidden = failed;
    mascot.replaceChildren(...(failed ? [] : [image]));
  }

  // Fisher–Yates法で、元の配列を変更せずにシャッフルします。
  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const eligible = TERMS.filter(term => termDefinition(term));
  const count = Math.min(QUESTION_COUNT, eligible.length);
  get('quizSummary').textContent = eligible.length
    ? '全' + eligible.length + '語からランダムに' + count + '問。説明に合う用語を選んでみましょう。'
    : '出題できる用語がありません。';
  get('quizStart').disabled = count === 0;
  if (count) get('quizStart').textContent = count + '問に挑戦する →';

  function choicesFor(term) {
    const others = shuffle(eligible.filter(other => other.id !== term.id));
    if (MATERIAL.quiz?.prioritizeRelated) {
      const related = new Set((MATERIAL.relations ?? []).flatMap(edge =>
        edge.a === term.id ? [edge.b] : edge.b === term.id ? [edge.a] : []));
      const priority = other => related.has(other.id) ? 0 : other.chapterId === term.chapterId ? 1 : 2;
      others.sort((a, b) => priority(a) - priority(b));
    }
    return shuffle([term, ...others.slice(0, 3)]);
  }

  function start() {
    if (!count) return;
    questions = shuffle(eligible).slice(0, QUESTION_COUNT).map(term => ({
      term,
      options: choicesFor(term)
    }));
    current = 0;
    score = 0;
    playing = true;
    get('quizIntro').hidden = true;
    get('quizResult').hidden = true;
    get('quizPlay').hidden = false;
    get('dictionary').hidden = true;
    showQuestion();
  }

  function showQuestion() {
    answered = false;
    showMascot('idle');
    const question = questions[current];
    get('quizCounter').textContent = '第 ' + (current + 1) + ' 問 / ' + questions.length + ' 問';
    get('quizProgress').style.width = current / questions.length * 100 + '%';
    get('quizDescription').textContent = termDefinition(question.term);
    get('quizOptions').replaceChildren();
    get('quizFeedback').hidden = true;
    get('quizVerdict').textContent = '';
    get('quizNext').hidden = true;
    get('quizNext').textContent = current === questions.length - 1 ? '結果を見る →' : '次の問題へ →';
    question.options.forEach((term, index) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'quiz-option';
      const title = document.createElement('span');
      title.className = 'quiz-option-title';
      title.textContent = ['A', 'B', 'C', 'D'][index] + '. ' + term.name;
      option.append(title);
      option.addEventListener('click', () => answer(term.id));
      get('quizOptions').append(option);
    });
    get('quizQuestion').focus();
  }

  function answer(selectedId) {
    if (!playing || answered) return;
    answered = true;
    const question = questions[current];
    const correct = selectedId === question.term.id;
    if (correct) score++;
    showMascot(correct ? 'correct' : 'incorrect');
    [...get('quizOptions').children].forEach((option, index) => {
      option.disabled = true;
      const term = question.options[index];
      if (term.id === question.term.id) {
        option.classList.add('correct');
        option.firstElementChild.textContent += ' ✓';
      } else if (term.id === selectedId) {
        option.classList.add('incorrect');
        option.firstElementChild.textContent += ' ✖';
      }
      const description = document.createElement('span');
      description.className = 'quiz-option-description';
      description.textContent = termDefinition(term);
      option.append(description);
    });
    get('quizFeedback').className = 'quiz-feedback ' + (correct ? 'correct' : 'incorrect');
    get('quizVerdict').textContent = correct ? '✓ 正解！' : '✕ 不正解。正解は「' + question.term.name + '」です。';
    get('quizFeedback').hidden = false;
    get('quizProgress').style.width = (current + 1) / questions.length * 100 + '%';
    get('quizNext').hidden = false;
    // 判定にフォーカスし、直後の4つの解説を上から読めるようにします。
    get('quizFeedback').focus();
  }

  function next() {
    if (!playing || !answered) return;
    current++;
    if (current < questions.length) {
      showQuestion();
      return;
    }
    playing = false;
    get('quizPlay').hidden = true;
    get('quizResult').hidden = false;
    get('quizAccuracy').textContent = Math.round(score / questions.length * 100) + '%';
    get('quizScoreText').textContent = questions.length + '問中 ' + score + '問正解。' +
      (score === questions.length ? '全問正解です！' : '辞典で復習して、また挑戦してみましょう。');
    get('quizResultHeading').focus();
  }

  function exit() {
    playing = false;
    questions = [];
    get('quizPlay').hidden = true;
    get('quizResult').hidden = true;
    get('quizIntro').hidden = false;
    get('dictionary').hidden = false;
    get('quizStart').focus();
  }

  get('quizStart').addEventListener('click', start);
  get('quizRetry').addEventListener('click', start);
  get('quizNext').addEventListener('click', next);
  get('quizExit').addEventListener('click', exit);
  get('quizReturn').addEventListener('click', exit);
})();
