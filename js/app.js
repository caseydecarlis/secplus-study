// App screens, progress and quizzes.
const DOMS = { 3: 'Security Architecture', 2: 'Threats, Vulnerabilities, Attacks', 4: 'Security Operations', 1: 'General Concepts', 5: 'Program Management' };
const WEIGHT = { 1: 16, 2: 24, 3: 19, 4: 27, 5: 14 }, ORDER = [1, 3, 2, 4, 5], KEY = 'secplus-study-1', DAY = 864e5;
LEVELS.sort((a, b) => ORDER.indexOf(a[1]) - ORDER.indexOf(b[1]));
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);
const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const CARDS = LESSONS.flatMap(l => l.terms.map(([t, d]) => ({ t, d, l: l.id, dom: l.d }))), cardBy = Object.fromEntries(CARDS.map(c => [c.t, c]));
const BANK = LESSONS.flatMap(l => l.q.map((q, i) => ({ id: l.id + '.' + i, o: l.o, q: q[0], a: q[1], why: q[2], l: l.id })));

// ---------- saved progress ----------
const blank = () => ({ v: 1, done: {}, cards: {}, miss: {}, lv: {}, ex: [], hands: {}, exam: '', run: null, upd: 0 });
let S = blank(), remote = null, timer = 0;
const clean = o => o && typeof o === 'object' && o.v === 1 && ['done', 'cards', 'miss', 'lv', 'hands'].every(k => o[k] && typeof o[k] === 'object') && Array.isArray(o.ex) ? { ...blank(), ...o } : null;
try { S = clean(JSON.parse(localStorage.getItem(KEY))) || S; } catch { }
if (S.run && !EXAMS.some(e => e.id === S.run.id)) S.run = null;
function save() {
  S.upd = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('This phone is blocking saved progress'); }
  if (remote) { clearTimeout(timer); timer = setTimeout(() => remote.set({ json: JSON.stringify(S) }).catch(() => { }), 1500); }
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => t.className = '', 2400); }

// ---------- small text format for lessons ----------
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
function prose(src) {
  let h = '', mode = ''; const set = m => { if (mode !== m) { h += { ul: '</ul>', ol: '</ol>', dl: '</dl>' }[mode] || ''; h += { ul: '<ul>', ol: '<ol>', dl: '<dl>' }[m] || ''; mode = m; } };
  for (const raw of src.split('\n')) {
    const s = raw.trim(); let m;
    if (!s) set('');
    else if (s.startsWith('## ')) { set(''); h += `<h2>${inl(s.slice(3))}</h2>`; }
    else if (s.startsWith('! ')) { set(''); h += `<div class="tip"><strong>On the exam</strong>${inl(s.slice(2))}</div>`; }
    else if (s.startsWith('- ')) { set('ul'); h += `<li>${inl(s.slice(2))}</li>`; }
    else if (m = s.match(/^([^|]{1,60}) \| (.+)$/)) { set('dl'); h += `<div><dt>${inl(m[1])}</dt><dd>${inl(m[2])}</dd></div>`; }
    else if (m = s.match(/^\d\. (.+)$/)) { set('ol'); h += `<li>${inl(m[1])}</li>`; }
    else { set(''); h += `<p>${inl(s)}</p>`; }
  }
  set(''); return h;
}

// ---------- pieces ----------
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { today: svg('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'), lessons: svg('<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>'), cards: svg('<rect x="3" y="7" width="13" height="13" rx="3"/><path d="M8 4h9a3 3 0 0 1 3 3v9"/>'), game: svg('<circle cx="7" cy="7" r="3.5"/><path d="M17 3.5 20.5 7 17 10.5 13.5 7zM4 14h6v6H4z"/><path d="m17 13.5 3.5 6.5h-7z"/>'), practice: svg('<path d="M9 5H5v16h14V5h-4M9 3h6v4H9zM8.500 14l2.500 2.500 4.500-5"/>'), ok: svg('<path d="m5 13 4 4L19 7"/>'), play: svg('<path d="M8 5v14l11-7z" fill="currentColor"/>'), info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.500v.1"/>'), gear: svg('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>') };
const head = (t, sub = '', back = '') => `<header>${back ? `<button class="back" data-a="go" data-v="${back}">‹ Back</button>` : ''}<h1>${esc(t)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</header>`;
const row = (href, ic, t, s, end = '', on = false) => `<a class="row" href="#${href}"><span class="ic${on ? ' on' : ''}">${ic}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="end">${end}</span></a>`;
const ordered = ORDER.flatMap(d => LESSONS.filter(l => l.d === d));
const nextLesson = () => ordered.find(l => !S.done[l.id]);
const due = () => CARDS.filter(c => S.cards[c.t] ? S.cards[c.t][1] <= today() : S.done[c.l]);
const nextLevel = () => LEVELS.find(l => !S.lv[l[0]]) || LEVELS.find(l => S.lv[l[0]] < 3) || LEVELS[0];

// ---------- screens ----------
let game = null, quiz = null, deck = null, tick = 0;
const V = {
  today() {
    const n = nextLesson(), d = due().length, lv = nextLevel(), left = S.exam ? Math.round((Date.parse(S.exam + 'T00:00Z') - today() * DAY) / DAY) : null;
    const t = left === null ? 'Ready to study?' : left > 1 ? `${left} days to your exam` : left === 1 ? 'Your exam is tomorrow' : left === 0 ? 'Exam day. You’ve got this.' : 'Your exam date has passed';
    return `<header><h1>${t}</h1><p>${Object.keys(S.done).length} of ${LESSONS.length} lessons done</p>${n ? `<button class="btn" data-a="go" data-v="lesson-${n.id}">${Object.keys(S.done).length ? 'Continue' : 'Start'}: ${esc(n.t)}</button>` : '<button class="btn" data-a="go" data-v="practice">All lessons done. Take an exam</button>'}</header><div class="pad">
${S.run ? row('exam', I.practice, 'Finish your exam', 'You left one in progress', '', true) : ''}
${row('deck-due', I.cards, 'Flash cards', d ? 'Ready to review' : 'Finish a lesson to unlock its cards', d || '', d > 0)}
${row('level-' + lv[0], I.game, 'Match game', 'Next: ' + lv[2], Object.values(S.lv).reduce((a, b) => a + b, 0) + ' ★', true)}
${row('quiz-mix', I.practice, 'Quick quiz', '10 mixed questions', '', true)}
<h2>Your progress</h2>${ORDER.map(k => { const L = LESSONS.filter(l => l.d === k), x = L.filter(l => S.done[l.id]).length; return `<div class="dom"><div><span>${DOMS[k]}</span><span class="dim">${x}/${L.length}</span></div><div class="bar" role="img" aria-label="${x} of ${L.length} lessons"><i style="width:${x / L.length * 100}%"></i></div></div>`; }).join('')}
${row('about', I.info, 'About the exam', 'Time, questions, scoring and test day')}
${row('settings', I.gear, 'Settings and backup', S.exam ? 'Exam: ' + new Date(S.exam + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' }) : 'Set your exam date')}</div>`;
  },
  lessons() {
    return head('Lessons', 'Basics first. Each takes about 5 minutes.') + '<div class="pad">' + ORDER.map(k => `<h2>${DOMS[k]}</h2><p class="dim">${WEIGHT[k]}% of the exam</p>` + LESSONS.filter(l => l.d === k).map(l => row('lesson-' + l.id, S.done[l.id] ? I.ok : I.lessons, l.t, `Objective ${l.o}`, '', !!S.done[l.id])).join('')).join('') + '</div>';
  },
  lesson(id) {
    const l = byId[id]; if (!l) return V.lessons();
    quiz = { kind: 'lesson', id, qs: l.q.map((q, i) => prep(BANK.find(b => b.id === id + '.' + i))) };
    const nx = ordered[ordered.indexOf(l) + 1];
    return head(l.t, `Objective ${l.o} · ${DOMS[l.d]}`, 'lessons') + `<div class="pad"><div style="padding-top:16px">${prose(l.body)}</div>
<h2>Watch</h2><p class="dim">Free videos, if you want to hear it explained. They need internet.</p>${l.v.map(v => `<a class="row" href="${v[1]}" target="_blank" rel="noopener"><span class="ic">${I.play}</span><span><b>${esc(v[0])}</b><small>${v[2] === 'V7' ? 'Professor Messer · made for the older SY0-701 exam' : v[2] === 'V8' ? 'Professor Messer · SY0-801' : 'YouTube'}</small></span></a>`).join('')}
<h2>Key terms</h2><dl>${l.terms.map(t => `<div><dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd></div>`).join('')}</dl>
<h2>Check yourself</h2>${quiz.qs.map(qHtml).join('')}
<button class="btn" data-a="done" data-v="${id}">${S.done[id] ? 'Done' : 'Mark lesson done'}${nx ? ' and go to the next' : ''}</button></div>`;
  },
  cards() {
    const n = due().length, st = CARDS.filter(c => S.cards[c.t]?.[0] >= 4).length;
    return head('Flash cards', `${st} of ${CARDS.length} learned`) + `<div class="pad"><a class="btn" style="text-decoration:none" href="#deck-due">${n ? `Review ${Math.min(n, 20)} card${n > 1 ? 's' : ''}` : 'Nothing due'}</a><p class="dim">Cards you know come back after longer and longer gaps. Cards you miss come back the same day.</p><h2>By area</h2>${ORDER.map(k => { const C = CARDS.filter(c => c.dom === k); return row('deck-' + k, I.cards, DOMS[k], `${C.filter(c => S.cards[c.t]?.[0] >= 4).length} of ${C.length} learned`); }).join('')}</div>`;
  },
  deck(k) {
    const pool = k === 'due' ? due() : CARDS.filter(c => c.dom === +k), rank = c => S.cards[c.t] ? S.cards[c.t][1] <= today() ? 0 : 2 : 1;
    deck = { k, q: shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, 20), i: 0, flip: false, good: 0 }; deck.n = deck.q.length;
    return deckHtml();
  },
  game() {
    return head('Match game', 'Read the clue, then match three tiles of the right term.') + '<div class="pad lv">' + ORDER.map(k => `<h2>${DOMS[k]}</h2>` + LEVELS.filter(l => l[1] === k).map(l => row('level-' + l[0], I.game, l[2], l[3].map(t => t[0]).join(', '), S.lv[l[0]] ? '★'.repeat(S.lv[l[0]]) : '', !!S.lv[l[0]])).join('')).join('') + '</div>';
  },
  level(id) {
    const l = LEVELS.find(x => x[0] === id); if (!l) return V.game();
    return head(l[2], 'Learn these six, then play.', 'game') + `<div class="pad">${l[3].map((t, i) => `<div class="leg"><span class="tile">${tileFace(i, t[0])}</span><span><b>${esc(t[1])}</b>${esc(cardBy[t[1]].d)}</span></div>`).join('')}<button class="btn" data-a="play" data-v="${id}">Play</button><p class="dim">Swipe a tile to swap it, or tap two neighbors. Match 4 or 5 for a power tile. Every match uses a move, so match the right term.</p></div>`;
  },
  practice() {
    const m = Object.keys(S.miss).length;
    return head('Practice', 'Quizzes, timed exams and hands-on tasks') + `<div class="pad">${row('about', I.info, 'About the exam', 'Time, questions, scoring and test day')}<h2>Quick practice</h2>${row('quiz-mix', I.practice, 'Mixed quiz', '10 questions, weighted like the exam')}${row('quiz-miss', I.practice, 'Questions you missed', m ? 'Get one right to clear it' : 'None right now', m || '')}${ORDER.map(k => row('quiz-' + k, I.practice, DOMS[k], '10 questions')).join('')}
<h2>Timed exams</h2><p class="dim">Save these for their dates in your plan. Seeing the questions early makes the score less useful.</p>${EXAMS.map(e => { const b = S.ex.filter(x => x.id === e.id).at(-1); return row('start-' + e.id, I.practice, e.title, `${e.questions.length} questions, ${e.minutes} minutes`, b ? b.pct + '%' : '', !!b); }).join('')}
<h2>Hands-on tasks</h2><p class="dim">Practice for the exam’s performance-based questions.</p>${HANDS.map(h => row('hands-' + h.id, I.practice, h.title, `Objective ${h.o}`, S.hands[h.id] != null ? S.hands[h.id] + '%' : '', S.hands[h.id] === 100)).join('')}</div>`;
  },
  quiz(k) {
    let pool = k === 'miss' ? BANK.filter(q => S.miss[q.id]) : k === 'mix' ? [] : BANK.filter(q => q.o[0] === k);
    if (k === 'mix') for (const [d, n] of [[1, 2], [2, 2], [3, 2], [4, 3], [5, 1]]) pool.push(...shuffle(BANK.filter(q => +q.o[0] === d)).slice(0, n));
    if (!pool.length) return head('Questions you missed', '', 'practice') + '<div class="pad"><p style="padding-top:16px">You have no missed questions. Any you get wrong in lessons and quizzes will show up here.</p></div>';
    quiz = { kind: 'quick', k, i: 0, good: 0, qs: shuffle(pool).slice(0, 10).map(prep) }; return quickHtml();
  },
  start(id) {
    const e = EXAMS.find(x => x.id === id); if (!e) return V.practice();
    return head(e.title, `${e.questions.length} questions, ${e.minutes} minutes`, 'practice') + `<div class="pad"><div style="padding-top:16px"><ul><li>The timer keeps running if you close the app.</li><li>You can skip, flag and go back.</li><li>Answers are shown at the end.</li><li>Your goal is 80% overall, with no area under 70%.</li></ul></div>${S.run ? '<p><b>Starting this replaces the exam you have in progress.</b></p>' : ''}<button class="btn" data-a="begin" data-v="${id}">Start the timer</button></div>`;
  },
  exam() {
    const r = S.run, e = r && EXAMS.find(x => x.id === r.id); if (!e) return V.practice();
    tick = setInterval(clock, 1000); return examHtml();
  },
  result(i) {
    const x = S.ex[+i], e = x && EXAMS.find(y => y.id === x.id); if (!e) return V.practice();
    const ok = x.pct >= 80 && Object.values(x.dom).every(d => d[0] / d[1] >= .7);
    return head(e.title, ok ? 'You met the goal: 80% overall and no area under 70%.' : 'Goal: 80% overall and no area under 70%.', 'practice') + `<div class="pad"><p class="score" style="margin:20px 0 6px">${x.pct}%</p><p>${x.good} of ${e.questions.length} correct. This is practice, not CompTIA’s own 100–900 scale.</p>${ORDER.filter(k => x.dom[k]).map(k => { const [a, b] = x.dom[k], p = Math.round(a / b * 100); return `<div class="dom"><div><span>${DOMS[k]}</span><span><b>${p}%</b> <span class="dim">${a}/${b}</span></span></div><div class="bar"><i style="width:${p}%"></i></div></div>`; }).join('')}<h2>${x.wrong.length ? 'Review what you missed' : 'Nothing missed'}</h2>${x.wrong.map(([n, mine]) => { const q = e.questions[n], c = q.a.slice(0, q.n || 1); return `<div class="qz"><p>${esc(q.q)}</p><div class="opt ok"><small>Correct</small>${c.map(esc).join('<br>')}</div><div class="opt no"><small>Your answer</small>${mine.length ? mine.map(j => esc(q.a[j])).join('<br>') : 'Not answered'}</div><div class="why">${esc(q.why)} <span class="dim">Objective ${q.o}</span></div></div>`; }).join('')}</div>`;
  },
  hands(id) {
    const h = HANDS.find(x => x.id === id); if (!h) return V.practice();
    quiz = { kind: 'hands', h, steps: h.steps && shuffle(h.steps.map((s, i) => i)) };
    if (h.steps) while (quiz.steps.every((s, i) => s === i)) quiz.steps = shuffle(quiz.steps);
    return head(h.title, `Objective ${h.o}`, 'practice') + `<div class="pad"><p style="padding-top:16px">${esc(h.task)}</p>${h.show ? `<pre>${h.show.map(esc).join('\n')}</pre>` : ''}<div id="hb">${h.steps ? stepsHtml() : h.items.map((it, i) => `<div style="margin:16px 0" id="hi${i}"><label for="hs${i}">${esc(it.p)}</label><select id="hs${i}"><option value="">Choose…</option>${shuffle([...new Set(it.options || h.options)]).map(o => `<option>${esc(o)}</option>`).join('')}</select><div class="why" hidden></div></div>`).join('')}</div><button class="btn" data-a="hcheck">Check</button><div id="hr" role="status"></div></div>`;
  },
  about() {
    const link = (t, s, u) => `<a class="row" href="${u}" target="_blank" rel="noopener"><span class="ic">${I.practice}</span><span><b>${t}</b><small>${s}</small></span></a>`;
    return head('About the exam', 'CompTIA Security+ V8, exam code SY0-801', 'today') + `<div class="pad"><div style="padding-top:16px">${prose(EXAM_INFO)}</div>
<h2>What it covers</h2>${ORDER.map(k => `<div class="dom"><div><span>${DOMS[k]}</span><b>${WEIGHT[k]}%</b></div><div class="bar"><i style="width:${WEIGHT[k] / 27 * 100}%"></i></div></div>`).join('')}
<h2>Try the formats</h2>${row('practice', I.practice, 'Timed exams and hands-on tasks', '90 questions in 90 minutes, like the real one')}
<h2>Check before you book</h2><p class="dim">Details were checked on December 31, 2026. Rules can change, so look at the official pages. These need internet.</p>${link('Security+ V8 exam details', 'CompTIA', 'https://www.comptia.org/en-us/certifications/security/v8/')}${link('Retake policy', 'CompTIA', 'https://www.comptia.org/en-us/resources/test-policies/comptia-certification-retake-policy/')}${link('ID requirements', 'CompTIA help', 'https://help.comptia.org/hc/en-us/articles/11187173177748-What-Are-the-Identification-Requirements-for-Taking-an-Exam')}${link('Rules for testing at home', 'CompTIA', 'https://www.comptia.org/en-us/resources/test-policies/online-proctored-exam-guidelines/')}</div>`;
  },
  settings() {
    return head('Settings and backup', `Version ${APP_VERSION}`, 'today') + `<div class="pad"><h2>Exam date</h2><label for="xd">When is your exam?</label><input type="date" id="xd" value="${esc(S.exam)}">
<h2>Backup</h2><p>Your progress is saved in this app only. Copy this code somewhere safe, such as Notes. To restore it, or to move to another copy of the app, paste it below.</p><button class="btn" data-a="copy">Copy my backup code</button><label for="bk">Backup code</label><textarea id="bk" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button class="btn alt" data-a="restore">Restore from this code</button>
<h2>App version</h2><p>Version <b>${APP_VERSION}</b></p>${typeof Updater !== 'undefined' && Updater ? '<button class="btn alt" data-a="update">Check for updates</button><p class="dim">The app also checks each time you open it online. Updates keep your progress.</p>' : ''}<h2>About</h2><p class="dim">A free, unofficial study aid for CompTIA Security+ SY0-801. Lessons and questions are original, and aren’t from the real exam. Not affiliated with or endorsed by CompTIA. Videos belong to their creators.</p></div>`;
  }
};

// ---------- questions ----------
const prep = q => ({ ...q, ord: shuffle(q.a.map((_, i) => i)), pick: null });
const qHtml = (q, qi) => `<div class="qz" id="q${qi}"><p>${esc(q.q)}</p>${q.ord.map(i => `<button class="opt${q.pick === null ? '' : i === 0 ? ' ok' : i === q.pick ? ' no' : ''}" data-a="ans" data-q="${qi}" data-v="${i}" ${q.pick === null ? '' : 'disabled'}>${q.pick !== null && i === 0 ? '<small>Correct</small>' : q.pick === i ? '<small>Your answer</small>' : ''}${esc(q.a[i])}</button>`).join('')}${q.pick === null ? '' : `<div class="why" role="status">${esc(q.why)}</div>`}</div>`;
function quickHtml() {
  const z = quiz, q = z.qs[z.i];
  if (!q) return head(`${z.good} of ${z.qs.length} correct`, z.good / z.qs.length >= .8 ? 'Strong work.' : 'Missed questions are saved for you to retry.', 'practice') + `<div class="pad"><button class="btn" data-a="again" data-v="quiz-${z.k}">New quiz</button><button class="btn alt" data-a="go" data-v="practice">Back to practice</button></div>`;
  return head(`Question ${z.i + 1} of ${z.qs.length}`, `Objective ${q.o}`, 'practice') + `<div class="pad">${qHtml(q, z.i)}${q.pick === null ? '' : `<button class="btn" data-a="qnext">${z.i + 1 < z.qs.length ? 'Next question' : 'See result'}</button><button class="btn alt" data-a="go" data-v="lesson-${q.l}">Read the lesson</button>`}</div>`;
}
function deckHtml() {
  const k = deck, c = k.q[k.i], b = k.k === 'due' ? 'today' : 'cards';
  if (!k.n) return head('Flash cards', '', 'cards') + '<div class="pad"><p style="padding-top:16px">Nothing is due. Finish a lesson to unlock its cards, or pick an area.</p><button class="btn" data-a="go" data-v="cards">Pick an area</button></div>';
  if (!c) return head('Deck done', `You knew ${k.good} of ${k.n} the first time.`, b) + `<div class="pad"><button class="btn" data-a="again" data-v="deck-${k.k}">More cards</button><button class="btn alt" data-a="go" data-v="cards">Done</button></div>`;
  return head(`${k.i + 1} of ${k.q.length}`, DOMS[c.dom], b) + `<div class="pad"><button class="fc${k.flip ? ' f' : ''}" data-a="flip"><span class="big">${esc(c.t)}</span>${k.flip ? `<span class="def">${esc(c.d)}</span>` : '<span>Tap to see what it means</span>'}</button>${k.flip ? '<div class="two"><button class="btn alt" data-a="card" data-v="0">Missed it</button><button class="btn" data-a="card" data-v="1">Knew it</button></div>' : ''}</div>`;
}
const left = () => Math.max(0, Math.round((S.run.end - Date.now()) / 1000)), mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function clock() { if (!S.run) return; const s = left(), e = $('#clk'); if (e) e.textContent = mmss(s); if (!s) finish(); }
function examHtml() {
  const r = S.run, e = EXAMS.find(x => x.id === r.id), n = e.questions.length;
  const bar = `<div class="exbar"><span id="clk">${mmss(left())}</span><span>${r.i < n ? `${r.i + 1} of ${n}` : 'Review'}</span><button data-a="xi" data-v="${r.i < n ? n : Math.min(r.last || 0, n - 1)}">${r.i < n ? 'Review' : 'Back'}</button></div>`;
  if (r.i >= n) { const un = r.ord.filter(j => !(r.ans[j] || []).length).length; return bar + `<div class="pad"><h2>${un ? `${un} not finished` : 'All answered'}</h2><p class="dim">Yellow is answered. A red outline is flagged.</p><div class="grid">${r.ord.map((j, i) => `<button class="${(r.ans[j] || []).length ? 'a' : ''} ${r.flag[j] ? 'm' : ''}" data-a="xi" data-v="${i}" aria-label="Question ${i + 1}${(r.ans[j] || []).length ? ', answered' : ''}${r.flag[j] ? ', flagged' : ''}">${i + 1}${r.flag[j] ? '!' : ''}</button>`).join('')}</div><button class="btn" data-a="xend">${un ? 'Finish anyway' : 'Finish and see my score'}</button></div>`; }
  const j = r.ord[r.i], q = e.questions[j], a = r.ans[j] || [];
  return bar + `<div class="pad"><div class="qz"><p style="margin-top:14px">${esc(q.q)}${q.n > 1 ? ` <span class="dim">(Choose ${q.n})</span>` : ''}</p>${r.opts[j].map(o => `<button class="opt${a.includes(o) ? ' sel' : ''}" aria-pressed="${a.includes(o)}" data-a="xa" data-v="${o}">${esc(q.a[o])}</button>`).join('')}</div><div class="two"><button class="btn alt" data-a="xi" data-v="${r.i - 1}" ${r.i ? '' : 'disabled'}>Previous</button><button class="btn" data-a="xi" data-v="${r.i + 1}">Next</button></div><button class="btn alt" data-a="xf">${r.flag[j] ? 'Remove flag' : 'Flag for later'}</button></div>`;
}
function finish() {
  const r = S.run, e = EXAMS.find(x => x.id === r.id), dom = {}, wrong = []; let good = 0;
  e.questions.forEach((q, j) => { const d = dom[q.o[0]] ??= [0, 0], a = r.ans[j] || [], n = q.n || 1; d[1]++; if (a.length === n && a.every(x => x < n)) { good++; d[0]++; } else wrong.push([j, a]); });
  S.ex.push({ id: r.id, at: Date.now(), good, pct: Math.round(good / e.questions.length * 100), dom, wrong }); S.run = null; save(); go('result-' + (S.ex.length - 1), true);
}
const stepsHtml = () => quiz.steps.map((s, i) => `<div class="step"><span>${i + 1}. ${esc(quiz.h.steps[s])}</span><button data-a="up" data-v="${i}" aria-label="Move up" ${i ? '' : 'disabled'}>↑</button><button data-a="dn" data-v="${i}" aria-label="Move down" ${i < quiz.steps.length - 1 ? '' : 'disabled'}>↓</button></div>`).join('');

// ---------- actions ----------
const paint = (h, top) => { app.innerHTML = h; if (top) scrollTo(0, 0); };
const A = {
  go: v => go(v), again: v => go(v, true),
  done(v) { S.done[v] = S.done[v] || Date.now(); save(); const n = ordered[ordered.indexOf(byId[v]) + 1]; toast('Lesson done. Its cards are unlocked.'); go(n ? 'lesson-' + n.id : 'today'); },
  ans(v, b) { const i = +b.dataset.q, q = quiz.qs[i]; if (q.pick !== null) return; q.pick = +v; if (q.pick) S.miss[q.id] = 1; else { delete S.miss[q.id]; if (quiz.kind === 'quick') quiz.good++; } save(); if (quiz.kind === 'quick') paint(quickHtml()); else $('#q' + i).outerHTML = qHtml(q, i); },
  qnext() { quiz.i++; paint(quickHtml(), true); },
  flip() { deck.flip = !deck.flip; paint(deckHtml()); },
  card(v) { const c = deck.q[deck.i], old = S.cards[c.t]?.[0] || 0, first = !deck.q.slice(0, deck.i).includes(c); if (+v) { if (first) { deck.good++; const b = Math.min(old + 1, 6); S.cards[c.t] = [b, today() + [0, 1, 2, 4, 8, 15, 30][b]]; } else S.cards[c.t] = [1, today() + 1]; } else { S.cards[c.t] = [0, today()]; deck.q.push(c); } save(); deck.i++; deck.flip = false; paint(deckHtml(), true); },
  play(id) { document.body.className = 'play'; scrollTo(0, 0); game = Game.start(LEVELS.find(l => l[0] === id), app, { def: t => cardBy[t].d, quit: () => go('level-' + id, true), end: r => { game = null; document.body.className = ''; if (r.won) S.lv[id] = Math.max(S.lv[id] || 0, r.stars); r.missed.forEach(t => S.cards[t] = [0, today()]); save(); const n = LEVELS[LEVELS.findIndex(l => l[0] === id) + 1]; paint(head(r.won ? 'Level cleared' : 'Out of moves', `${r.score} points`, 'game') + `<div class="pad">${r.won ? `<p class="stars" aria-label="${r.stars} of 3 stars">${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)}</p>` : '<p style="padding-top:16px">Every match costs a move, so wait for the term that fits the clue. Hints are free, but they cost you a star.</p>'}${r.missed.length ? `<h2>Worth another look</h2><p class="dim">These were added to your flash cards.</p><dl>${r.missed.map(t => `<div><dt>${esc(t)}</dt><dd>${esc(cardBy[t].d)}</dd></div>`).join('')}</dl>` : ''}${r.won && n ? `<button class="btn" data-a="go" data-v="level-${n[0]}">Next level: ${esc(n[2])}</button>` : ''}<button class="btn ${r.won ? 'alt' : ''}" data-a="play" data-v="${id}">Play again</button></div>`, true); } }); },
  begin(id) { const e = EXAMS.find(x => x.id === id); S.run = { id, end: Date.now() + e.minutes * 6e4, i: 0, ord: shuffle(e.questions.map((_, i) => i)), opts: e.questions.map(q => shuffle(q.a.map((_, i) => i))), ans: {}, flag: {} }; save(); go('exam', true); },
  xi(v) { if (S.run.i < S.run.ord.length) S.run.last = S.run.i; S.run.i = +v; save(); paint(examHtml(), true); },
  xa(v) { const r = S.run, j = r.ord[r.i], n = EXAMS.find(x => x.id === r.id).questions[j].n || 1; let a = r.ans[j] || []; v = +v; a = a.includes(v) ? a.filter(x => x !== v) : n === 1 ? [v] : a.length < n ? [...a, v] : a; if (n > 1 && !a.includes(v) && a.length === n) toast(`Choose only ${n}. Tap one to remove it.`); r.ans[j] = a; save(); paint(examHtml()); },
  xf() { const r = S.run, j = r.ord[r.i]; r.flag[j] = !r.flag[j]; save(); paint(examHtml()); },
  xend: () => finish(),
  up(v) { A.mv(+v, -1); }, dn(v) { A.mv(+v, 1); },
  mv(i, d) { const s = quiz.steps;[s[i], s[i + d]] = [s[i + d], s[i]]; $('#hb').innerHTML = stepsHtml(); $('#hr').textContent = ''; },
  hcheck() {
    const h = quiz.h; let g = 0, n;
    if (h.steps) { n = h.steps.length; quiz.steps.forEach((s, i) => { if (s === i) g++; }); $('#hr').innerHTML = `<div class="why"><b>${g} of ${n} in the right place.</b> ${g === n ? esc(h.why) : 'Move the steps and check again.'}</div>`; }
    else { n = h.items.length; h.items.forEach((it, i) => { const ok = $('#hs' + i).value === it.a; if (ok) g++; const w = $(`#hi${i} .why`); w.hidden = false; w.innerHTML = ok ? `<b style="color:var(--ok)">Correct.</b> ${esc(it.why)}` : `<b style="color:var(--bad)">It’s ${esc(it.a)}.</b> ${esc(it.why)}`; }); $('#hr').innerHTML = `<div class="why"><b>${g} of ${n} correct.</b></div>`; }
    S.hands[h.id] = Math.max(S.hands[h.id] || 0, Math.round(g / n * 100)); save();
  },
  async update(v, b) { b.disabled = true; b.textContent = 'Checking…'; const x = await Updater.now(); if (x === 'new') { b.textContent = 'Updating…'; setTimeout(() => location.reload(), 15000); navigator.serviceWorker.addEventListener('controllerchange', () => location.reload()); return; } b.disabled = false; b.textContent = 'Check for updates'; toast(x === 'same' ? 'You have the newest version' : 'Couldn’t check. Are you online?'); },
  copy() { const c = btoa(unescape(encodeURIComponent(JSON.stringify(S)))), t = $('#bk'); t.value = c; Promise.resolve().then(() => navigator.clipboard.writeText(c)).then(() => toast('Copied'), () => { t.focus(); t.select(); toast('Press and hold the code to copy it'); }); },
  restore() { let o = null; try { o = clean(JSON.parse(decodeURIComponent(escape(atob($('#bk').value.replace(/\s/g, '')))))); } catch { } if (!o) return toast('That code isn’t complete. Copy it again.'); S = o; save(); toast('Progress restored'); go('today'); }
};
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, b); });
app.addEventListener('change', e => { if (e.target.id === 'xd') { S.exam = /^\d{4}-\d\d-\d\d$/.test(e.target.value) ? e.target.value : ''; save(); toast(S.exam ? 'Exam date saved' : 'Exam date cleared'); } });

// ---------- navigation ----------
const TABS = [['today', 'Today'], ['lessons', 'Lessons'], ['cards', 'Cards'], ['game', 'Game'], ['practice', 'Practice']];
const PARENT = { lesson: 'lessons', deck: 'cards', level: 'game', quiz: 'practice', start: 'practice', exam: 'practice', result: 'practice', hands: 'practice', settings: 'today', about: 'today' };
function go(v, force) { if (location.hash.slice(1) === v) { if (force) show(); } else location.hash = v; }
function show() {
  game?.stop(); game = null; clearInterval(tick); document.body.className = '';
  const h = location.hash.slice(1) || 'today', i = h.indexOf('-'), v = i < 0 ? h : h.slice(0, i), arg = i < 0 ? '' : h.slice(i + 1), name = Object.hasOwn(V, v) ? v : 'today';
  paint(V[name](arg), true); const tab = PARENT[name] || name;
  $('#nav').innerHTML = TABS.map(([k, t]) => `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${I[k]}${t}</a>`).join('');
}
addEventListener('hashchange', show); show();

// Inside Claude, progress is also kept with the page. On the installed app it stays on the phone.
(async () => {
  const db = await window.claude?.use?.('db'); if (!db) return;
  try { const ref = db.doc('progress/main'), s = await ref.get(); let o = null; if (s.exists) try { o = clean(JSON.parse(s.data().json)); } catch { } if (o && o.upd > S.upd) { S = o; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } if (['', '#today', '#lessons', '#cards', '#game', '#practice'].includes(location.hash)) show(); } remote = ref; if (S.upd && (!o || S.upd > o.upd)) save(); } catch { }
})();
