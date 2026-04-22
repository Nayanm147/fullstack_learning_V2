/* ════════════════════════════════════════════
   PrepMaster v2 — app.js
   Full engine: quiz, readable, flashcards,
   AI bot (Gemini), theme toggle, bookmarks,
   stats, weak spots, timed challenge
════════════════════════════════════════════ */

/* ── TOPIC METADATA ──────────────────────── */
const TOPICS = {
  devops:     { label: 'DevOps',               icon: 'settings',       color: '#f97316' },
  html_css:   { label: 'HTML & CSS',           icon: 'code-2',         color: '#ec4899' },
  java:       { label: 'Java',                 icon: 'coffee',         color: '#f59e0b' },
  javascript: { label: 'JavaScript & Node.js', icon: 'braces',         color: '#facc15' },
  mongodb:    { label: 'MongoDB',              icon: 'database',       color: '#4ade80' },
  spring:     { label: 'Spring Boot',          icon: 'leaf',           color: '#22d3ee' },
  typescript: { label: 'TypeScript',           icon: 'file-type',      color: '#6366f1' },
};

/* ── QUIZ STATE ──────────────────────────── */
let S = {
  topic: null, mode: 'practice',
  questions: [], currentIdx: 0,
  score: 0, streak: 0, bestStreak: 0,
  answers: [],
  timerInterval: null, timerLeft: 20,
  sessionStart: null,
};

/* ── LOCAL STORAGE HELPERS ───────────────── */
const LS = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v)        { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k)           { try { localStorage.removeItem(k); } catch {} },
};
const getStats     = () => LS.get('pm_stats', {});
const saveStats    = s  => LS.set('pm_stats', s);
const getBookmarks = () => LS.get('pm_bookmarks', []);
const saveBookmarks= b  => LS.set('pm_bookmarks', b);
const getHistory   = () => LS.get('pm_history', []);
const saveHistory  = h  => LS.set('pm_history', h);
const getWrong     = () => LS.get('pm_wrong', []);
const saveWrong    = w  => LS.set('pm_wrong', w);

/* ── UTILS ───────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function esc(s) {
  if (!s) return '';
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function icon(name, size = 16) {
  return `<svg width="${size}" height="${size}" data-lucide="${name}"></svg>`;
}

/* ── THEME TOGGLE ────────────────────────── */
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  LS.set('pm_theme', next);
}

function initTheme() {
  const saved = LS.get('pm_theme', null);
  if (saved) document.documentElement.setAttribute('data-theme', saved);
}

/* ── SCREEN MANAGER ──────────────────────── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) { el.classList.add('active'); window.scrollTo(0, 0); }

  if (id === 'screen-home')       renderHome();
  if (id === 'screen-stats')      renderStats();
  if (id === 'screen-bookmarks')  renderBookmarks();
  if (id === 'screen-flashcards') renderFlashcardConfig();

  // re-render lucide icons after DOM change
  lucide.createIcons();
}

/* ── HOME RENDER ─────────────────────────── */
function renderHome() {
  const grid = document.getElementById('topics-grid');
  const stats = getStats();
  grid.innerHTML = Object.entries(TOPICS).map(([key, meta]) => {
    const qs = QUESTIONS_DB[key] || [];
    const ts = stats[key] || { attempted: 0, correct: 0 };
    const pct = ts.attempted ? Math.round((ts.correct / ts.attempted) * 100) : 0;
    return `
      <div class="topic-card" onclick="openConfig('${key}')"
           style="--tc-color:${meta.color}">
        <div class="topic-icon" style="background:${meta.color}18; color:${meta.color}">
          ${icon(meta.icon, 20)}
        </div>
        <div class="topic-name">${esc(meta.label)}</div>
        <div class="topic-count">${qs.length} questions</div>
        <div class="topic-prog-bar">
          <div class="topic-prog-fill" style="width:${pct}%;background:${meta.color}"></div>
        </div>
        <div class="topic-prog-pct">${pct ? pct + '% accuracy' : 'Not started'}</div>
      </div>`;
  }).join('');
  lucide.createIcons();
}

/* ── CONFIG SCREEN ───────────────────────── */
function openConfig(topicKey) {
  S.topic = topicKey;
  const meta = TOPICS[topicKey];
  const qs = QUESTIONS_DB[topicKey] || [];

  document.getElementById('config-title').textContent = meta.label;
  document.getElementById('config-icon').innerHTML = `<span style="font-size:2rem">${icon(meta.icon, 32)}</span>`;
  document.getElementById('config-name').textContent = meta.label;
  document.getElementById('config-count').textContent = qs.length + ' questions available';
  document.getElementById('config-banner').style.cssText =
    `background:linear-gradient(135deg,${meta.color}18,${meta.color}05);border:1px solid ${meta.color}33`;

  const slider = document.getElementById('q-count-slider');
  slider.max = Math.min(qs.length, 50);
  slider.value = Math.min(10, qs.length);
  updateQCount(slider.value);

  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-mode="practice"]').classList.add('active');
  S.mode = 'practice';

  toggleSliderVisibility('practice');
  showScreen('screen-config');
}

function updateQCount(v) {
  document.getElementById('q-count-val').textContent = v;
}

function selectMode(btn) {
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  S.mode = btn.dataset.mode;
  toggleSliderVisibility(S.mode);
}

function toggleSliderVisibility(mode) {
  // "all" and "readable" don't need the slider
  const sliderSec = document.getElementById('shuffle-section');
  const sliderRow = document.querySelector('.slider-row')?.parentElement;
  const showSlider = mode !== 'all' && mode !== 'readable';
  if (sliderRow) sliderRow.style.display = showSlider ? 'block' : 'none';
  if (sliderSec) sliderSec.style.display = showSlider ? 'block' : 'none';
}

function startQuiz() {
  const qs = QUESTIONS_DB[S.topic] || [];

  /* ── Readable mode → separate screen ── */
  if (S.mode === 'readable') {
    openReadableView(S.topic);
    return;
  }

  /* ── All questions mode ── */
  if (S.mode === 'all') {
    let allQs = [...qs];
    const doShuffle = document.getElementById('shuffle-toggle').checked;
    if (doShuffle) allQs = shuffle(allQs);
    launchQuiz(allQs, S.topic, 'practice');
    return;
  }

  /* ── Regular modes ── */
  const count = parseInt(document.getElementById('q-count-slider').value);
  const doShuffle = document.getElementById('shuffle-toggle').checked;
  let selected = [...qs];
  if (doShuffle) selected = shuffle(selected);
  selected = selected.slice(0, count);
  launchQuiz(selected, S.topic, S.mode);
}

/* ── QUICK START HELPERS ─────────────────── */
function startRandomMixed() {
  let all = [];
  Object.entries(QUESTIONS_DB).forEach(([key, qs]) => {
    qs.forEach(q => all.push({ ...q, _topic: key }));
  });
  all = shuffle(all).slice(0, 30);
  S.topic = 'mixed'; S.mode = 'practice';
  launchQuiz(all, 'mixed', 'practice');
}

function startWeakSpots() {
  const wrong = getWrong();
  if (!wrong.length) { alert('No wrong answers recorded yet. Complete some quizzes first!'); return; }
  S.topic = 'weakspots'; S.mode = 'practice';
  launchQuiz(shuffle(wrong).slice(0, 20), 'weakspots', 'practice');
}

function startTimedChallenge() {
  let all = [];
  Object.entries(QUESTIONS_DB).forEach(([key, qs]) => {
    qs.forEach(q => all.push({ ...q, _topic: key }));
  });
  all = shuffle(all).slice(0, 30);
  S.topic = 'timed_challenge'; S.mode = 'timed';
  launchQuiz(all, 'timed_challenge', 'timed');
}

/* ── LAUNCH QUIZ ─────────────────────────── */
function launchQuiz(questions, topicKey, mode) {
  clearTimer();
  Object.assign(S, {
    questions, currentIdx: 0, score: 0,
    streak: 0, bestStreak: 0, answers: [],
    mode, topic: topicKey,
    sessionStart: Date.now(),
  });
  document.getElementById('timer-bar-wrap').style.display = mode === 'timed' ? 'block' : 'none';
  document.getElementById('feedback-panel').style.display = 'none';
  document.getElementById('exam-next-wrap').style.display = 'none';
  showScreen('screen-quiz');
  renderQuestion();
}

/* ── READABLE VIEW ───────────────────────── */
function openReadableView(topicKey) {
  const meta = TOPICS[topicKey];
  const qs = QUESTIONS_DB[topicKey] || [];
  document.getElementById('readable-title').textContent = meta.label + ' — All Questions';
  renderReadableContent(qs, topicKey);
  showScreen('screen-readable');
}

let _readableTopicKey = '';
let _readableAllQs = [];

function renderReadableContent(qs, topicKey) {
  _readableTopicKey = topicKey;
  _readableAllQs = qs;
  const meta = TOPICS[topicKey];
  const body = document.getElementById('readable-body');
  const letters = ['A','B','C','D','E','F'];

  body.innerHTML = `
    <div class="readable-section">
      <div class="readable-section-title"
           style="background:${meta.color}14;color:${meta.color}">
        ${icon(meta.icon, 18)}
        ${esc(meta.label)} — ${qs.length} Questions
      </div>
      ${qs.map((q, qi) => {
        const qOpts = q.options.map((opt, i) => {
          const isCorrect = opt.trim() === q.correct.trim();
          const correctBadge = isCorrect
            ? `<span class="r-correct-badge">${icon('check-circle', 12)} Correct</span>`
            : '';
          return `
            <div class="readable-option">
              <span class="r-letter">${letters[i]}</span>
              <span class="r-text">${esc(opt)}</span>
              ${correctBadge}
            </div>`;
        }).join('');

        return `
          <div class="readable-q-block">
            <div class="readable-q-num">Q${qi + 1}</div>
            <div class="readable-q-text">${esc(q.question)}</div>
            <div class="readable-options">${qOpts}</div>
          </div>`;
      }).join('')}
    </div>`;
  lucide.createIcons();
}

function filterReadable(query) {
  const q = query.trim().toLowerCase();
  if (!q) { renderReadableContent(_readableAllQs, _readableTopicKey); return; }
  const filtered = _readableAllQs.filter(item =>
    item.question.toLowerCase().includes(q) ||
    item.options.some(o => o.toLowerCase().includes(q)) ||
    item.correct.toLowerCase().includes(q)
  );
  renderReadableContent(filtered, _readableTopicKey);
  document.getElementById('readable-title').textContent =
    TOPICS[_readableTopicKey].label + ` — ${filtered.length} results`;
}

/* ── RENDER QUESTION ─────────────────────── */
function renderQuestion() {
  clearTimer();
  const q = S.questions[S.currentIdx];
  const total = S.questions.length;

  document.getElementById('quiz-meta').textContent = `Q ${S.currentIdx + 1} of ${total}`;
  document.getElementById('progress-bar').style.width = `${(S.currentIdx / total) * 100}%`;
  document.getElementById('quiz-score-badge').innerHTML = `${icon('check', 13)} ${S.score}`;

  // Streak
  const streakEl = document.getElementById('streak-badge');
  if (S.streak >= 3) {
    streakEl.style.display = 'inline-flex';
    document.getElementById('streak-count').textContent = S.streak;
  } else {
    streakEl.style.display = 'none';
  }

  // Bookmark state
  const bmarks = getBookmarks();
  const isBM = bmarks.some(b => b.question === q.question);
  const bBtn = document.getElementById('bookmark-btn');
  bBtn.classList.toggle('bookmarked', isBM);

  // Question
  document.getElementById('q-num').textContent = `Question ${S.currentIdx + 1}`;
  document.getElementById('q-text').textContent = q.question;

  // Options
  const letters = ['A','B','C','D','E','F'];
  document.getElementById('options-list').innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" onclick="selectAnswer(${i})" data-idx="${i}">
      <span class="opt-letter">${letters[i]}</span>
      <span class="opt-text">${esc(opt)}</span>
    </button>`).join('');

  document.getElementById('feedback-panel').style.display = 'none';
  document.getElementById('exam-next-wrap').style.display = 'none';

  // Animate card
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  requestAnimationFrame(() => { card.style.animation = 'slideIn 0.3s ease'; });

  lucide.createIcons();

  if (S.mode === 'timed') startTimer();
}

/* ── TIMER ───────────────────────────────── */
function startTimer() {
  S.timerLeft = 20;
  const bar = document.getElementById('timer-bar');
  const cnt = document.getElementById('timer-count');
  bar.style.transition = 'none';
  bar.style.width = '100%';
  bar.className = 'timer-bar';
  requestAnimationFrame(() => {
    bar.style.transition = 'width 1s linear, background 1s linear';
    S.timerInterval = setInterval(() => {
      S.timerLeft--;
      bar.style.width = `${(S.timerLeft / 20) * 100}%`;
      cnt.textContent = S.timerLeft;
      if (S.timerLeft <= 7)  bar.className = 'timer-bar danger';
      else if (S.timerLeft <= 12) bar.className = 'timer-bar warning';
      if (S.timerLeft <= 0) { clearTimer(); timeUp(); }
    }, 1000);
  });
}

function clearTimer() {
  if (S.timerInterval) { clearInterval(S.timerInterval); S.timerInterval = null; }
}

function timeUp() {
  const q = S.questions[S.currentIdx];
  S.answers.push({ q: q.question, chosen: null, correct: q.correct, isCorrect: false, skipped: true, topic: q._topic || S.topic });
  S.streak = 0;
  recordWrong(q);
  disableOptions();
  highlightCorrect(q.correct, q.options);
  showFeedback(false, null, q.correct);
}

/* ── SELECT ANSWER ───────────────────────── */
function selectAnswer(idx) {
  clearTimer();
  const q = S.questions[S.currentIdx];
  const chosen = q.options[idx];
  const isCorrect = chosen.trim() === q.correct.trim();

  disableOptions();
  highlightAnswer(idx, isCorrect, q.correct, q.options);

  if (isCorrect) {
    S.score++; S.streak++;
    S.bestStreak = Math.max(S.bestStreak, S.streak);
  } else {
    S.streak = 0;
    recordWrong(q);
  }

  // Update streak badge
  const streakEl = document.getElementById('streak-badge');
  if (S.streak >= 3) {
    streakEl.style.display = 'inline-flex';
    document.getElementById('streak-count').textContent = S.streak;
  } else {
    streakEl.style.display = 'none';
  }

  document.getElementById('quiz-score-badge').innerHTML = `${icon('check', 13)} ${S.score}`;

  S.answers.push({ q: q.question, chosen, correct: q.correct, isCorrect, skipped: false, topic: q._topic || S.topic });

  if (S.mode === 'practice') {
    showFeedback(isCorrect, chosen, q.correct);
  } else if (S.mode === 'exam') {
    showExamNext();
  } else {
    // timed: brief visual then auto-advance
    setTimeout(nextQuestion, 1100);
  }
  lucide.createIcons();
}

function disableOptions() {
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
}

function highlightAnswer(chosenIdx, isCorrect, correct, options) {
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    if (options[i].trim() === correct.trim()) btn.classList.add('correct');
    else if (i === chosenIdx && !isCorrect) btn.classList.add('wrong');
    else btn.classList.add('dimmed');
  });
}

function highlightCorrect(correct, options) {
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    if (options[i].trim() === correct.trim()) btn.classList.add('correct');
    else btn.classList.add('dimmed');
  });
}

function showFeedback(isCorrect, chosen, correct) {
  const panel = document.getElementById('feedback-panel');
  const inner = document.getElementById('feedback-inner');
  if (isCorrect) {
    inner.innerHTML = `<div class="feedback-correct">${icon('check-circle', 16)} Correct!</div>`;
  } else if (!chosen) {
    inner.innerHTML = `<div class="feedback-wrong">${icon('clock', 16)} Time's up!</div>
      <div class="feedback-explanation">Correct answer: <strong style="color:var(--green)">${esc(correct)}</strong></div>`;
  } else {
    inner.innerHTML = `<div class="feedback-wrong">${icon('x-circle', 16)} Incorrect</div>
      <div class="feedback-explanation">Correct answer: <strong style="color:var(--green)">${esc(correct)}</strong></div>`;
  }
  panel.style.display = 'block';
  lucide.createIcons();
}

function showExamNext() {
  document.getElementById('exam-next-wrap').style.display = 'flex';
  lucide.createIcons();
}

/* ── NEXT QUESTION ───────────────────────── */
function nextQuestion() {
  S.currentIdx++;
  if (S.currentIdx >= S.questions.length) finishQuiz();
  else renderQuestion();
}

/* ── BOOKMARK ────────────────────────────── */
function toggleBookmark() {
  const q = S.questions[S.currentIdx];
  let bmarks = getBookmarks();
  const idx = bmarks.findIndex(b => b.question === q.question);
  if (idx >= 0) bmarks.splice(idx, 1);
  else bmarks.push({ question: q.question, correct: q.correct, topic: q._topic || S.topic });
  saveBookmarks(bmarks);
  document.getElementById('bookmark-btn').classList.toggle('bookmarked', idx < 0);
}

/* ── RECORD WRONG ────────────────────────── */
function recordWrong(q) {
  let wrong = getWrong();
  if (!wrong.find(w => w.question === q.question)) wrong.push({ ...q });
  if (wrong.length > 200) wrong = wrong.slice(-200);
  saveWrong(wrong);
}

/* ── FINISH QUIZ ─────────────────────────── */
function finishQuiz() {
  clearTimer();
  const total = S.questions.length;
  const correct = S.answers.filter(a => a.isCorrect).length;
  const wrong = S.answers.filter(a => !a.isCorrect && !a.skipped).length;
  const skipped = S.answers.filter(a => a.skipped).length;
  const pct = Math.round((correct / total) * 100);

  // Icon based on score
  const iconName = pct >= 80 ? 'trophy' : pct >= 60 ? 'thumbs-up' : pct >= 40 ? 'book-open' : 'alert-circle';
  document.getElementById('results-icon').innerHTML = icon(iconName, 26);
  document.getElementById('results-title').textContent =
    pct >= 80 ? 'Excellent Work!' : pct >= 60 ? 'Good Effort!' : pct >= 40 ? 'Keep Practicing!' : 'Room to Grow!';

  document.getElementById('ring-pct').textContent = pct + '%';
  document.getElementById('rstat-correct').textContent = correct;
  document.getElementById('rstat-wrong').textContent = wrong;
  document.getElementById('rstat-skipped').textContent = skipped;
  document.getElementById('rstat-streak').textContent = S.bestStreak;

  // Animate ring
  setTimeout(() => {
    const circle = document.getElementById('score-ring-circle');
    const offset = 326.7 - (pct / 100) * 326.7;
    circle.style.transition = 'stroke-dashoffset 1.2s ease';
    circle.style.strokeDashoffset = offset;
  }, 300);

  // Update stats
  let stats = getStats();
  const topicKey = S.topic;
  if (!stats[topicKey]) stats[topicKey] = { attempted: 0, correct: 0 };
  stats[topicKey].attempted += total;
  stats[topicKey].correct += correct;
  S.answers.forEach(ans => {
    const t = ans.topic;
    if (t && t !== topicKey && TOPICS[t]) {
      if (!stats[t]) stats[t] = { attempted: 0, correct: 0 };
      stats[t].attempted++;
      if (ans.isCorrect) stats[t].correct++;
    }
  });
  saveStats(stats);

  // History
  let hist = getHistory();
  hist.unshift({ topic: topicKey, topicLabel: TOPICS[topicKey]?.label || topicKey, correct, total, pct, mode: S.mode, date: new Date().toLocaleDateString(), duration: Math.round((Date.now() - S.sessionStart) / 1000) });
  if (hist.length > 50) hist = hist.slice(0, 50);
  saveHistory(hist);

  // Remove corrected from wrong bank
  const correctQs = S.answers.filter(a => a.isCorrect).map(a => a.q);
  let wrongList = getWrong();
  wrongList = wrongList.filter(w => !correctQs.includes(w.question));
  saveWrong(wrongList);

  document.getElementById('review-list').style.display = 'none';
  showScreen('screen-results');
  lucide.createIcons();
}

/* ── REVIEW ──────────────────────────────── */
function reviewAnswers() {
  const el = document.getElementById('review-list');
  if (el.style.display !== 'none') { el.style.display = 'none'; return; }
  el.innerHTML = S.answers.map((ans, i) => {
    const cls = ans.skipped ? 'review-skipped' : ans.isCorrect ? 'review-correct' : 'review-wrong';
    let ansHtml = '';
    if (ans.skipped) {
      ansHtml = `<div class="review-ans" style="color:var(--amber)">Timed out</div>
                 <div class="review-ans review-correct-ans">Correct: ${esc(ans.correct)}</div>`;
    } else if (!ans.isCorrect) {
      ansHtml = `<div class="review-ans review-your">You answered: ${esc(ans.chosen)}</div>
                 <div class="review-ans review-correct-ans">Correct: ${esc(ans.correct)}</div>`;
    } else {
      ansHtml = `<div class="review-ans review-correct-ans">Correct: ${esc(ans.correct)}</div>`;
    }
    return `<div class="review-item ${cls}">
      <div class="review-q">Q${i+1}. ${esc(ans.q)}</div>${ansHtml}</div>`;
  }).join('');
  el.style.display = 'flex';
  el.scrollIntoView({ behavior: 'smooth' });
}

function retryWrong() {
  const wrongOnes = S.answers.filter(a => !a.isCorrect);
  if (!wrongOnes.length) { alert('No wrong answers to retry!'); return; }
  const qs = wrongOnes.map(a => S.questions.find(q => q.question === a.q)).filter(Boolean);
  if (!qs.length) { alert('Could not recover questions.'); return; }
  launchQuiz(shuffle(qs), S.topic, 'practice');
}

/* ── STATS SCREEN ────────────────────────── */
function renderStats() {
  const stats = getStats();
  const hist = getHistory();

  let totalAtt = 0, totalCorr = 0;
  Object.values(stats).forEach(s => { totalAtt += s.attempted; totalCorr += s.correct; });
  const overallPct = totalAtt ? Math.round((totalCorr / totalAtt) * 100) : 0;

  document.getElementById('overall-stats').innerHTML = `
    <div class="ostat"><div class="ostat-val">${totalAtt}</div><div class="ostat-label">Answered</div></div>
    <div class="ostat"><div class="ostat-val">${totalCorr}</div><div class="ostat-label">Correct</div></div>
    <div class="ostat"><div class="ostat-val">${overallPct}%</div><div class="ostat-label">Accuracy</div></div>
    <div class="ostat"><div class="ostat-val">${hist.length}</div><div class="ostat-label">Sessions</div></div>
    <div class="ostat"><div class="ostat-val">${getWrong().length}</div><div class="ostat-label">Weak Spots</div></div>
    <div class="ostat"><div class="ostat-val">${getBookmarks().length}</div><div class="ostat-label">Bookmarks</div></div>`;

  document.getElementById('topic-stats-grid').innerHTML = Object.entries(TOPICS).map(([key, meta]) => {
    const ts = stats[key] || { attempted: 0, correct: 0 };
    const pct = ts.attempted ? Math.round((ts.correct / ts.attempted) * 100) : 0;
    return `
      <div class="topic-stat-row">
        <div class="tsr-name">${icon(meta.icon, 14)} ${meta.label}</div>
        <div class="tsr-bar-outer">
          <div class="tsr-bar-fill" style="width:${pct}%;background:${meta.color}"></div>
        </div>
        <div class="tsr-pct">${pct}%</div>
      </div>`;
  }).join('');

  document.getElementById('history-list').innerHTML = hist.slice(0, 15).map(h => {
    const cls = h.pct >= 70 ? 'good' : h.pct >= 50 ? 'ok' : 'bad';
    const meta = TOPICS[h.topic];
    const lbl = meta?.label || h.topicLabel || h.topic;
    return `
      <div class="history-item">
        <span class="history-topic">${lbl}</span>
        <span class="history-date">${h.date} · ${h.mode}</span>
        <span class="history-score ${cls}">${h.pct}% (${h.correct}/${h.total})</span>
      </div>`;
  }).join('') || '<p class="empty-state">No sessions yet.</p>';

  lucide.createIcons();
}

function clearStats() {
  if (!confirm('Reset all stats, history and weak spots? This cannot be undone.')) return;
  LS.del('pm_stats'); LS.del('pm_history'); LS.del('pm_wrong');
  renderStats();
}

/* ── BOOKMARKS SCREEN ────────────────────── */
function renderBookmarks() {
  const bmarks = getBookmarks();
  const body = document.getElementById('bookmarks-body');
  if (!bmarks.length) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${icon('bookmark', 48)}</div>
        <p>No bookmarks yet.<br>Press the bookmark button during a quiz to save questions.</p>
      </div>`;
    lucide.createIcons();
    return;
  }
  body.innerHTML = bmarks.map((b, i) => {
    const meta = TOPICS[b.topic] || {};
    return `
      <div class="bookmark-item">
        <div class="bookmark-topic">${meta.label || b.topic}</div>
        <div class="bookmark-q">${esc(b.question)}</div>
        <div class="bookmark-ans">${icon('check-circle', 13)} ${esc(b.correct)}</div>
        <button class="bookmark-remove" onclick="removeBookmark(${i})" title="Remove">${icon('x', 14)}</button>
      </div>`;
  }).join('');
  lucide.createIcons();
}

function removeBookmark(idx) {
  let bmarks = getBookmarks();
  bmarks.splice(idx, 1);
  saveBookmarks(bmarks);
  renderBookmarks();
}

function clearBookmarks() {
  if (!confirm('Clear all bookmarks?')) return;
  saveBookmarks([]);
  renderBookmarks();
}

/* ── FLASHCARDS ──────────────────────────── */
let FC = { questions: [], idx: 0, know: 0, wrong: 0 };

function renderFlashcardConfig() {
  document.getElementById('flashcard-config').style.display = 'block';
  document.getElementById('flashcard-area').style.display = 'none';
  const grid = document.getElementById('fc-topic-grid');
  grid.innerHTML = Object.entries(TOPICS).map(([key, meta]) =>
    `<button class="fc-topic-btn" onclick="startFlashcards('${key}')">
      ${icon(meta.icon, 16)} ${meta.label}
     </button>`
  ).join('') +
  `<button class="fc-topic-btn" onclick="startFlashcards('mixed')">
    ${icon('shuffle', 16)} Random Mix
   </button>`;
  lucide.createIcons();
}

function startFlashcards(topicKey) {
  let qs;
  if (topicKey === 'mixed') {
    qs = [];
    Object.values(QUESTIONS_DB).forEach(arr => qs.push(...arr));
    qs = shuffle(qs).slice(0, 30);
  } else {
    qs = shuffle([...(QUESTIONS_DB[topicKey] || [])]).slice(0, 20);
  }
  FC = { questions: qs, idx: 0, know: 0, wrong: 0 };
  document.getElementById('flashcard-config').style.display = 'none';
  document.getElementById('flashcard-area').style.display = 'block';
  renderFlashcard();
}

function renderFlashcard() {
  if (FC.idx >= FC.questions.length) {
    document.getElementById('flashcard-area').innerHTML = `
      <div style="text-align:center;padding:4rem 1.5rem">
        <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:#fff">
          ${icon('star', 26)}
        </div>
        <h3 style="font-size:1.4rem;margin-bottom:0.5rem">Deck Complete!</h3>
        <p style="color:var(--text2);margin-bottom:1.5rem">
          Got it: <strong style="color:var(--green)">${FC.know}</strong> &nbsp; Still learning: <strong style="color:var(--red)">${FC.wrong}</strong>
        </p>
        <div style="display:flex;gap:0.75rem;justify-content:center">
          <button class="btn-outline" onclick="renderFlashcardConfig()">Choose Topic</button>
          <button class="btn-primary" onclick="startFlashcards('mixed')">New Mix</button>
        </div>
      </div>`;
    lucide.createIcons();
    return;
  }
  const q = FC.questions[FC.idx];
  document.getElementById('fc-progress').textContent =
    `Card ${FC.idx + 1} of ${FC.questions.length}  ·  Got it: ${FC.know}  ·  Learning: ${FC.wrong}`;
  document.getElementById('fc-front-text').textContent = q.question;
  document.getElementById('fc-back-text').textContent = q.correct;
  document.getElementById('fc-card').classList.remove('flipped');
  lucide.createIcons();
}

function flipCard() {
  document.getElementById('fc-card').classList.toggle('flipped');
}

function fcRate(rating) {
  if (rating === 'know') FC.know++;
  else if (rating === 'wrong') FC.wrong++;
  FC.idx++;
  renderFlashcard();
}

/* ── AI BOT ──────────────────────────────── */
let aiMessages = [];
let aiApiKey = LS.get('pm_gemini_key', '');

function openAiBot() {
  document.getElementById('ai-panel').style.display = 'flex';
  document.getElementById('ai-overlay').style.display = 'block';
  checkApiKeyUI();
  lucide.createIcons();
}

function closeAiBot() {
  document.getElementById('ai-panel').style.display = 'none';
  document.getElementById('ai-overlay').style.display = 'none';
}

function checkApiKeyUI() {
  const setup = document.getElementById('ai-api-setup');
  if (aiApiKey) {
    setup.style.display = 'none';
  } else {
    setup.style.display = 'block';
  }
}

function saveApiKey() {
  const key = document.getElementById('gemini-api-key').value.trim();
  if (!key) { alert('Please enter a valid API key.'); return; }
  aiApiKey = key;
  LS.set('pm_gemini_key', key);
  checkApiKeyUI();
}

function clearAiChat() {
  aiMessages = [];
  const msgs = document.getElementById('ai-messages');
  msgs.innerHTML = `
    <div class="ai-welcome">
      ${icon('sparkles', 28)}
      <p>Ask me to explain any question, concept, or answer from your quiz. I'm here to help you understand — not just memorize.</p>
    </div>`;
  lucide.createIcons();
}

function askAiCurrentQ() {
  if (!S.questions.length) return;
  const q = S.questions[S.currentIdx];
  openAiBot();
  const msg = `Explain this question and its correct answer:\n\nQuestion: ${q.question}\n\nCorrect Answer: ${q.correct}`;
  document.getElementById('ai-input').value = msg;
  setTimeout(() => sendAiMessage(), 100);
}

function aiInputKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendAiMessage();
  }
}

async function sendAiMessage() {
  const input = document.getElementById('ai-input');
  const text = input.value.trim();
  if (!text) return;
  if (!aiApiKey) { alert('Please enter your Gemini API key first.'); return; }

  input.value = '';
  input.style.height = 'auto';

  appendAiMsg('user', text);
  aiMessages.push({ role: 'user', parts: [{ text }] });

  // Show typing indicator
  const typingId = 'typing-' + Date.now();
  const msgsEl = document.getElementById('ai-messages');
  msgsEl.innerHTML += `<div class="ai-typing" id="${typingId}"><span></span><span></span><span></span></div>`;
  msgsEl.scrollTop = msgsEl.scrollHeight;

  const sendBtn = document.getElementById('ai-send-btn');
  sendBtn.disabled = true;

  try {
    const systemContext = `You are PrepMaster AI, an expert technical study assistant helping students prepare for software engineering interviews. Topics include: DevOps, HTML/CSS, Java, JavaScript, Node.js, MongoDB, Spring Boot, and TypeScript. When explaining questions or answers:
- Be concise and clear
- Use code examples when relevant (wrap in backticks)
- Point out common mistakes or traps in MCQ options
- Relate concepts to real-world usage
- Be encouraging and educational`;

    // Build messages for Gemini
    const historyForApi = aiMessages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: m.parts
    }));

    const body = {
      systemInstruction: { parts: [{ text: systemContext }] },
      contents: [
        ...historyForApi,
        { role: 'user', parts: [{ text }] }
      ],
      generationConfig: { maxOutputTokens: 800, temperature: 0.7 }
    };

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${aiApiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    );

    const data = await res.json();

    if (!res.ok) {
      const errMsg = data?.error?.message || 'API error. Check your API key.';
      throw new Error(errMsg);
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
    aiMessages.push({ role: 'assistant', parts: [{ text: reply }] });

    document.getElementById(typingId)?.remove();
    appendAiMsg('bot', reply);

  } catch (err) {
    document.getElementById(typingId)?.remove();
    appendAiMsg('bot', `Error: ${err.message}. Please check your API key and try again.`);
  }

  sendBtn.disabled = false;
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function appendAiMsg(role, text) {
  const msgsEl = document.getElementById('ai-messages');

  // Remove welcome message on first real message
  const welcome = msgsEl.querySelector('.ai-welcome');
  if (welcome) welcome.remove();

  const cls = role === 'user' ? 'ai-msg-user' : 'ai-msg-bot';
  // Convert markdown-ish code blocks and backticks
  let html = esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');

  const div = document.createElement('div');
  div.className = `ai-msg ${cls}`;
  div.innerHTML = html;
  msgsEl.appendChild(div);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

/* ── QUIT MODAL ──────────────────────────── */
function confirmQuit() {
  document.getElementById('quit-modal').style.display = 'flex';
  lucide.createIcons();
}
function closeQuitModal() {
  document.getElementById('quit-modal').style.display = 'none';
}
function quitQuiz() {
  clearTimer();
  closeQuitModal();
  showScreen('screen-home');
}

/* ── KEYBOARD SHORTCUTS ──────────────────── */
document.addEventListener('keydown', e => {
  const quizActive = document.getElementById('screen-quiz').classList.contains('active');
  if (quizActive) {
    if (['1','2','3','4'].includes(e.key)) {
      const btns = document.querySelectorAll('.option-btn:not(:disabled)');
      if (btns[parseInt(e.key)-1]) btns[parseInt(e.key)-1].click();
    }
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      if (document.getElementById('feedback-panel').style.display !== 'none')
        document.getElementById('btn-next')?.click();
    }
    if (e.key === 'b' || e.key === 'B') toggleBookmark();
    if (e.key === 'Escape') confirmQuit();
  }

  const fcActive = document.getElementById('screen-flashcards').classList.contains('active');
  if (fcActive && document.getElementById('flashcard-area').style.display !== 'none') {
    if (e.key === ' ') { e.preventDefault(); flipCard(); }
    if (e.key === '1') fcRate('wrong');
    if (e.key === '2') fcRate('skip');
    if (e.key === '3') fcRate('know');
  }

  if (e.key === 'Escape') {
    closeAiBot();
    closeQuitModal();
  }
});

/* ── INIT ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderHome();
  lucide.createIcons();
});
