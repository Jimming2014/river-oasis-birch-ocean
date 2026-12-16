let geoScore = 0;
let geoRound = 0;
const GEO_ROUNDS = 5;

function initGeo() {
  const tabs = document.querySelectorAll('.geo-tabs .tab');
  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const type = tab.dataset.tab;
      if (type === 'quiz') startGeoQuiz();
      else if (type === 'info') renderProvinceInfo();
      else if (type === 'challenge') startGeoChallenge();
    };
  });
  startGeoQuiz();
}

function startGeoQuiz() {
  geoScore = 0;
  geoRound = 0;
  nextGeoQuestion();
}

function nextGeoQuestion() {
  const content = document.getElementById('geo-content');
  if (geoRound >= GEO_ROUNDS) {
    content.innerHTML = `
      <div class="quiz-card" style="text-align:center">
        <h3>🗺️ Kết thúc vòng chơi!</h3>
        <p class="score-display">Bạn đúng <span class="points">${geoScore}/${GEO_ROUNDS}</span></p>
        <p>+${geoScore * 8} XP</p>
        <button class="btn btn-run" onclick="startGeoQuiz()">Chơi lại</button>
      </div>
    `;
    addXP(geoScore * 8, '– Đố vị trí địa lý');
    if (geoScore >= 4 && !state.badges.includes('geo_5')) {
      state.badges.push('geo_5');
      showToast('🏆 Huy hiệu mới: Địa lý gia!');
      saveState();
      updateBadges();
    }
    return;
  }

  geoRound++;
  const province = provinces[Math.floor(Math.random() * provinces.length)];
  const quizType = Math.floor(Math.random() * 3);

  let question = '';
  let correct = '';
  let options = [];

  if (quizType === 0) {
    // Which province belongs to region?
    question = `Tỉnh/thành nào thuộc vùng <strong>${province.region}</strong>?`;
    correct = province.name;
    options = [province.name];
    while (options.length < 4) {
      const r = provinces[Math.floor(Math.random() * provinces.length)].name;
      if (!options.includes(r)) options.push(r);
    }
  } else if (quizType === 1) {
    // Famous place
    question = `Địa danh / đặc điểm nổi tiếng của <strong>${province.name}</strong> là gì?`;
    correct = province.famous;
    options = [province.famous];
    while (options.length < 4) {
      const r = provinces[Math.floor(Math.random() * provinces.length)].famous;
      if (!options.includes(r)) options.push(r);
    }
  } else {
    // Climate
    question = `Khí hậu đặc trưng của <strong>${province.name}</strong>?`;
    correct = province.climate;
    options = [province.climate];
    const climates = [...new Set(provinces.map(p => p.climate))];
    while (options.length < 4 && options.length < climates.length) {
      const r = climates[Math.floor(Math.random() * climates.length)];
      if (!options.includes(r)) options.push(r);
    }
  }

  options = options.sort(() => Math.random() - 0.5);

  content.innerHTML = `
    <div class="geo-quiz-area">
      <div class="quiz-progress">Câu ${geoRound}/${GEO_ROUNDS} · Điểm: ${geoScore}</div>
      <div class="geo-question">${question}</div>
      <div class="geo-options">
        ${options.map(opt => `
          <div class="geo-option" onclick="answerGeo(this, '${String(opt).replace(/'/g, "\\'")}', '${String(correct).replace(/'/g, "\\'")}')">${opt}</div>
        `).join('')}
      </div>
    </div>
  `;
}

function answerGeo(el, chosen, correct) {
  document.querySelectorAll('.geo-option').forEach(o => o.style.pointerEvents = 'none');

  if (chosen === correct) {
    el.classList.add('correct');
    geoScore++;
  } else {
    el.classList.add('wrong');
    document.querySelectorAll('.geo-option').forEach(o => {
      if (o.textContent === correct) o.classList.add('correct');
    });
  }

  setTimeout(nextGeoQuestion, 1000);
}

// ===== INFO =====
function renderProvinceInfo() {
  const content = document.getElementById('geo-content');
  content.innerHTML = `
    <div style="margin-bottom:16px; text-align:center; color:var(--text-muted)">
      Chọn một tỉnh/thành để xem thông tin
    </div>
    <div class="geo-options" style="max-width:700px; margin:0 auto">
      ${provinces.map(p => `
        <div class="geo-option" onclick="showProvinceDetail('${p.name}')">${p.name}</div>
      `).join('')}
    </div>
    <div id="province-detail"></div>
  `;
}

function showProvinceDetail(name) {
  const p = provinces.find(x => x.name === name);
  if (!p) return;
  const detail = document.getElementById('province-detail');
  detail.innerHTML = `
    <div class="province-info-card" style="margin-top:24px">
      <h3>${p.name}</h3>
      <div class="info-row"><span>Vùng</span><span>${p.region}</span></div>
      <div class="info-row"><span>Khí hậu</span><span>${p.climate}</span></div>
      <div class="info-row"><span>Dân số (ước tính)</span><span>${p.population}</span></div>
      <div class="info-row"><span>Nổi tiếng</span><span>${p.famous}</span></div>
    </div>
  `;
  // small XP for exploring
  addXP(2, '– Khám phá tỉnh');
}

// ===== CHALLENGE (quick 8 questions) =====
function startGeoChallenge() {
  geoScore = 0;
  geoRound = 0;
  // temporarily higher rounds
  const original = GEO_ROUNDS;
  // We reuse the same logic but with more questions via a flag
  nextChallengeQuestion();
}

function nextChallengeQuestion() {
  const TOTAL = 8;
  const content = document.getElementById('geo-content');

  if (geoRound >= TOTAL) {
    content.innerHTML = `
      <div class="quiz-card" style="text-align:center">
        <h3>⚡ Thử thách hoàn thành!</h3>
        <p class="score-display">Đúng <span class="points">${geoScore}/${TOTAL}</span></p>
        <p>+${geoScore * 10} XP</p>
        <button class="btn btn-run" onclick="startGeoChallenge()">Chơi lại</button>
      </div>
    `;
    addXP(geoScore * 10, '– Thử thách địa lý');
    return;
  }

  geoRound++;
  const province = provinces[Math.floor(Math.random() * provinces.length)];
  // Always region type for challenge speed
  const question = `Tỉnh/thành nào thuộc vùng <strong>${province.region}</strong>?`;
  const correct = province.name;
  let options = [correct];
  while (options.length < 4) {
    const r = provinces[Math.floor(Math.random() * provinces.length)].name;
    if (!options.includes(r)) options.push(r);
  }
  options = options.sort(() => Math.random() - 0.5);

  content.innerHTML = `
    <div class="geo-quiz-area">
      <div class="quiz-progress">Thử thách ${geoRound}/${TOTAL} · Điểm: ${geoScore}</div>
      <div class="geo-question">${question}</div>
      <div class="geo-options">
        ${options.map(opt => `
          <div class="geo-option" onclick="answerChallenge(this, '${opt.replace(/'/g, "\\'")}', '${correct.replace(/'/g, "\\'")}')">${opt}</div>
        `).join('')}
      </div>
    </div>
  `;
}

function answerChallenge(el, chosen, correct) {
  document.querySelectorAll('.geo-option').forEach(o => o.style.pointerEvents = 'none');
  if (chosen === correct) {
    el.classList.add('correct');
    geoScore++;
  } else {
    el.classList.add('wrong');
    document.querySelectorAll('.geo-option').forEach(o => {
      if (o.textContent === correct) o.classList.add('correct');
    });
  }
  setTimeout(nextChallengeQuestion, 800);
}
