let currentTopic = null;
let currentWords = [];
let flashIndex = 0;
let matchPairs = [];
let selectedMatch = null;
let quizIndex = 0;
let quizScore = 0;
let learnedCount = 0;

function initEnglish() {
  const content = document.getElementById('english-content');
  const tabs = document.querySelectorAll('.english-tabs .tab');

  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const type = tab.dataset.tab;
      if (type === 'topics') renderTopics();
      else if (type === 'match') startMatchGame();
      else if (type === 'quiz') startQuiz();
    };
  });

  renderTopics();
}

function renderTopics() {
  const content = document.getElementById('english-content');
  content.innerHTML = `
    <div class="topics-grid">
      ${vocabTopics.map(t => `
        <div class="topic-card" onclick="openTopic('${t.id}')">
          <div class="emoji">${t.emoji}</div>
          <h3>${t.name}</h3>
          <div class="count">${t.words.length} từ</div>
        </div>
      `).join('')}
    </div>
  `;
}

function openTopic(id) {
  currentTopic = vocabTopics.find(t => t.id === id);
  if (!currentTopic) return;
  currentWords = [...currentTopic.words];
  flashIndex = 0;
  renderFlashcards();
}

function renderFlashcards() {
  const content = document.getElementById('english-content');
  if (flashIndex >= currentWords.length) {
    content.innerHTML = `
      <div class="quiz-card" style="text-align:center">
        <h3>🎉 Hoàn thành chủ đề!</h3>
        <p>Bạn đã xem hết ${currentWords.length} từ của chủ đề <strong>${currentTopic.name}</strong></p>
        <p class="score-display">+${currentWords.length * 2} XP</p>
        <button class="btn btn-run" onclick="renderTopics()">← Chọn chủ đề khác</button>
      </div>
    `;
    addXP(currentWords.length * 2, '– Học từ vựng');
    learnedCount += currentWords.length;
    if (learnedCount >= 10 && !state.badges.includes('vocab_10')) {
      state.badges.push('vocab_10');
      showToast('🏆 Huy hiệu mới: Học 10 từ!');
      saveState();
      updateBadges();
    }
    return;
  }

  const word = currentWords[flashIndex];
  content.innerHTML = `
    <div style="text-align:center; margin-bottom:12px; color:var(--text-muted)">
      ${currentTopic.emoji} ${currentTopic.name} · ${flashIndex + 1}/${currentWords.length}
    </div>
    <div class="flashcard-container">
      <div class="flashcard" id="flashcard" onclick="this.classList.toggle('flipped')">
        <div class="flashcard-face flashcard-front">
          <div class="flashcard-word">${word.en}</div>
          <div class="flashcard-phonetic">${word.phonetic}</div>
          <div style="font-size:0.85rem; opacity:0.7">Chạm để xem nghĩa</div>
        </div>
        <div class="flashcard-face flashcard-back">
          <div class="flashcard-meaning">${word.vi}</div>
          <div style="margin-top:12px; font-size:0.95rem; opacity:0.9">${word.example}</div>
        </div>
      </div>
    </div>
    <div class="flashcard-controls">
      <button class="btn btn-clear" onclick="prevCard()">← Trước</button>
      <button class="btn btn-run" onclick="nextCard()">Tiếp →</button>
    </div>
  `;
}

function nextCard() {
  flashIndex++;
  renderFlashcards();
}

function prevCard() {
  if (flashIndex > 0) {
    flashIndex--;
    renderFlashcards();
  }
}

// ===== MATCH GAME =====
function startMatchGame() {
  // Pick a random topic and 4 words
  const topic = vocabTopics[Math.floor(Math.random() * vocabTopics.length)];
  const words = [...topic.words].sort(() => Math.random() - 0.5).slice(0, 4);

  matchPairs = words.map(w => ({ en: w.en, vi: w.vi, id: w.en }));
  selectedMatch = null;

  const left = matchPairs.map(p => ({ text: p.en, id: p.id, side: 'en' }));
  const right = matchPairs.map(p => ({ text: p.vi, id: p.id, side: 'vi' })).sort(() => Math.random() - 0.5);

  const content = document.getElementById('english-content');
  content.innerHTML = `
    <div style="text-align:center; margin-bottom:16px">
      <strong>${topic.emoji} ${topic.name}</strong> – Ghép từ với nghĩa
    </div>
    <div class="match-grid" id="match-grid">
      ${left.map(item => `
        <div class="match-item" data-id="${item.id}" data-side="en" onclick="selectMatch(this)">${item.text}</div>
      `).join('')}
      ${right.map(item => `
        <div class="match-item" data-id="${item.id}" data-side="vi" onclick="selectMatch(this)">${item.text}</div>
      `).join('')}
    </div>
    <div class="score-display" id="match-score">Ghép đúng: 0/${matchPairs.length}</div>
  `;
}

function selectMatch(el) {
  if (el.classList.contains('correct')) return;

  if (!selectedMatch) {
    // First selection
    document.querySelectorAll('.match-item.selected').forEach(e => e.classList.remove('selected'));
    el.classList.add('selected');
    selectedMatch = el;
    return;
  }

  // Second selection
  if (selectedMatch === el) {
    el.classList.remove('selected');
    selectedMatch = null;
    return;
  }

  const id1 = selectedMatch.dataset.id;
  const id2 = el.dataset.id;
  const side1 = selectedMatch.dataset.side;
  const side2 = el.dataset.side;

  if (side1 === side2) {
    // Same side – just switch
    selectedMatch.classList.remove('selected');
    el.classList.add('selected');
    selectedMatch = el;
    return;
  }

  if (id1 === id2) {
    // Correct
    selectedMatch.classList.remove('selected');
    selectedMatch.classList.add('correct');
    el.classList.add('correct');
    selectedMatch = null;

    const correctCount = document.querySelectorAll('.match-item.correct').length / 2;
    document.getElementById('match-score').textContent = `Ghép đúng: ${correctCount}/${matchPairs.length}`;

    if (correctCount === matchPairs.length) {
      addXP(15, '– Hoàn thành ghép từ!');
      setTimeout(() => {
        showToast('🎉 Tuyệt vời! Chơi lại nhé');
        startMatchGame();
      }, 1200);
    }
  } else {
    // Wrong
    el.classList.add('wrong');
    selectedMatch.classList.add('wrong');
    setTimeout(() => {
      el.classList.remove('wrong');
      selectedMatch.classList.remove('wrong', 'selected');
      selectedMatch = null;
    }, 600);
  }
}

// ===== QUIZ =====
function startQuiz() {
  // Collect all words
  const allWords = vocabTopics.flatMap(t => t.words);
  // Shuffle and take 5
  currentWords = [...allWords].sort(() => Math.random() - 0.5).slice(0, 5);
  quizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const content = document.getElementById('english-content');
  if (quizIndex >= currentWords.length) {
    content.innerHTML = `
      <div class="quiz-card" style="text-align:center">
        <h3>🎯 Kết quả</h3>
        <p class="score-display">Bạn đúng <span class="points">${quizScore}/${currentWords.length}</span></p>
        <p>+${quizScore * 5} XP</p>
        <button class="btn btn-run" onclick="startQuiz()">Chơi lại</button>
        <button class="btn btn-clear" onclick="renderTopics()" style="margin-left:8px">Về chủ đề</button>
      </div>
    `;
    addXP(quizScore * 5, '– Quiz từ vựng');
    return;
  }

  const word = currentWords[quizIndex];
  // Generate options
  const allMeanings = vocabTopics.flatMap(t => t.words.map(w => w.vi));
  let options = [word.vi];
  while (options.length < 4) {
    const r = allMeanings[Math.floor(Math.random() * allMeanings.length)];
    if (!options.includes(r)) options.push(r);
  }
  options = options.sort(() => Math.random() - 0.5);

  content.innerHTML = `
    <div class="quiz-progress">Câu ${quizIndex + 1}/${currentWords.length}</div>
    <div class="quiz-card">
      <div class="quiz-question">Từ "<strong>${word.en}</strong>" có nghĩa là gì?</div>
      <div class="quiz-options">
        ${options.map(opt => `
          <div class="quiz-option" onclick="answerQuiz(this, '${opt.replace(/'/g, "\\'")}', '${word.vi.replace(/'/g, "\\'")}')">${opt}</div>
        `).join('')}
      </div>
    </div>
  `;
}

function answerQuiz(el, chosen, correct) {
  // Disable further clicks
  document.querySelectorAll('.quiz-option').forEach(o => o.style.pointerEvents = 'none');

  if (chosen === correct) {
    el.classList.add('correct');
    quizScore++;
  } else {
    el.classList.add('wrong');
    // Highlight correct
    document.querySelectorAll('.quiz-option').forEach(o => {
      if (o.textContent === correct) o.classList.add('correct');
    });
  }

  setTimeout(() => {
    quizIndex++;
    renderQuizQuestion();
  }, 900);
}
