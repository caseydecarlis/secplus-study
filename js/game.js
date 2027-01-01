// Match-3 game. Each tile colour is one term. A clue is shown; match three tiles of the term that fits it.
const SHAPES = [
  ['#e5383b', '<rect x="6" y="6" width="88" height="88" rx="26"/>'],
  ['#1e88e5', '<circle cx="50" cy="50" r="46"/>'],
  ['#1f9d55', '<path d="M50 3 92 18v34c0 24-18 38-42 46C26 90 8 76 8 52V18z"/>'],
  ['#8e44ad', '<path d="M28 6h44l25 44-25 44H28L3 50z" stroke-linejoin="round"/>'],
  ['#d9480f', '<path d="M50 2 98 50 50 98 2 50z" stroke-width="8" stroke-linejoin="round"/>'],
  ['#00808a', '<path d="M50 5 95 39 78 93H22L5 39z" stroke-width="8" stroke-linejoin="round"/>']
];
const tileFace = (k, label, sp) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${SHAPES[k][0]}" stroke="${sp ? '#fff' : SHAPES[k][0]}" ${sp ? 'stroke-width="7"' : ''}>${SHAPES[k][1]}</g><path d="M28 22q20-10 42 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>${sp === 'line' ? '<path d="M50 12v14M50 74v14M12 50h6M82 50h6" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' : sp === 'all' ? '<path d="m50 66 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff"/>' : ''}</svg><span style="font-size:${label.length > 5 ? 12 : label.length > 4 ? 13.5 : 16}px">${label.replace(/&/g, '&amp;')}</span>`;

const Board = {
  C: 6, R: 7,
  // g is a grid of {k, sp}. All helpers are free of page code so they can be tested.
  make(rand) {
    const g = [];
    for (let r = 0; r < this.R; r++) { g.push([]); for (let c = 0; c < this.C; c++) { let k; do k = Math.floor(rand() * 6); while ((c > 1 && g[r][c - 1].k === k && g[r][c - 2].k === k) || (r > 1 && g[r - 1][c].k === k && g[r - 2][c].k === k)); g[r].push({ k }); } }
    return g;
  },
  runs(g) {
    const out = [];
    const scan = (n, m, at) => { for (let i = 0; i < n; i++) for (let j = 0; j < m;) { let e = j + 1; const k = g[at(i, j)[0]][at(i, j)[1]].k; while (e < m && g[at(i, e)[0]][at(i, e)[1]].k === k) e++; if (e - j > 2) out.push({ k, cells: Array.from({ length: e - j }, (_, x) => at(i, j + x)) }); j = e; } };
    scan(this.R, this.C, (i, j) => [i, j]); scan(this.C, this.R, (i, j) => [j, i]);
    return out;
  },
  swap(g, a, b) { const t = g[a[0]][a[1]]; g[a[0]][a[1]] = g[b[0]][b[1]]; g[b[0]][b[1]] = t; },
  // every legal swap, with the kinds it would match
  moves(g) {
    const out = [];
    for (let r = 0; r < this.R; r++) for (let c = 0; c < this.C; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const b = [r + dr, c + dc]; if (b[0] >= this.R || b[1] >= this.C) continue;
      this.swap(g, [r, c], b); const ks = this.runs(g).map(x => x.k); this.swap(g, [r, c], b);
      if (ks.length) out.push({ a: [r, c], b, ks });
    }
    return out;
  }
};

const Game = {
  start(level, root, hooks) {
    const [id, , title, terms] = level, GOAL = 8, MOVES = 15, rnd = Math.random;
    const shuf = a => { for (let i = a.length; i > 1;) { const j = Math.floor(rnd() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const clues = [...shuf([0, 1, 2, 3, 4, 5]).map(k => [k, 0]), ...shuf([0, 1, 2, 3, 4, 5]).slice(0, 2).map(k => [k, 1])];
    if (clues[5][0] === clues[6][0]) clues.splice(6, 2, clues[7], clues[6]);
    let g = Board.make(rnd), at = 0, moves = MOVES, score = 0, busy = false, sel = null, hints = 0, dead = false, size = 50; const missed = new Set();
    root.innerHTML = `<div class="gm"><div class="gtop"><button data-g="quit" aria-label="Leave game">✕</button><span id="gs"></span><button data-g="hint">Hint</button></div><div class="clue" id="gc" aria-live="polite"></div><div class="say" id="gy" aria-live="polite">Match three of the term that fits the clue.</div><div class="bwrap"><div class="board" id="gb"></div></div></div>`;
    const $ = s => root.querySelector(s), bd = $('#gb'), wrap = $('.bwrap'), wait = ms => new Promise(r => setTimeout(r, ms));
    const head = () => { $('#gs').textContent = `${at}/${GOAL} clues · ${moves} moves · ${score}`; if (at < GOAL) $('#gc').textContent = terms[clues[at][0]][2 + clues[at][1]]; };
    const fit = () => { size = Math.floor(Math.min(wrap.clientWidth / Board.C, wrap.clientHeight / Board.R, 74)); bd.style.width = size * Board.C + 'px'; bd.style.height = size * Board.R + 'px'; draw(); };
    const el = t => { if (!t.el) { t.el = document.createElement('button'); t.el.className = 'tile'; t.el.t = t; face(t); bd.append(t.el); } return t.el; };
    const face = t => { t.el.innerHTML = tileFace(t.k, terms[t.k][0], t.sp); t.el.setAttribute('aria-label', terms[t.k][1]); };
    const put = (t, r, c) => { const e = el(t); e.style.width = e.style.height = size + 'px'; e.style.transform = `translate(${c * size}px,${r * size}px)`; };
    const draw = () => g.forEach((row, r) => row.forEach((t, c) => put(t, r, c)));
    const find = t => { for (let r = 0; r < Board.R; r++) { const c = g[r].indexOf(t); if (c >= 0) return [r, c]; } return null; };
    const pick = t => { bd.querySelectorAll('.sel,.hint').forEach(e => e.classList.remove('sel', 'hint')); sel = t; if (t) t.el.classList.add('sel'); };
    // The next clue is always one that can be matched right now. Shuffle only if no clue left has a move.
    const ensure = () => {
      if (at >= GOAL) return;
      const can = new Set(Board.moves(g).flatMap(m => m.ks)), last = at ? clues[at - 1][0] : -1;
      let i = clues.findIndex((c, n) => n >= at && can.has(c[0]) && c[0] !== last); if (i < 0) i = clues.findIndex((c, n) => n >= at && can.has(c[0]));
      if (i >= 0) { clues.splice(at, 0, clues.splice(i, 1)[0]); return; }
      const k = clues[at][0];
      for (let n = 1; n <= 3000; n++) {
        const flat = shuf(g.flat()); g = Array.from({ length: Board.R }, (_, r) => flat.slice(r * Board.C, (r + 1) * Board.C));
        if (!Board.runs(g).length && Board.moves(g).some(m => m.ks.includes(k))) break;
        if (n % 200 === 0) shuf(g.flat()).slice(0, 3).forEach(t => { t.k = k; if (t.el) face(t); });
      }
      $('#gy').textContent += ' (Board shuffled.)'; draw(); return true;
    };
    async function resolve(swapAt) {
      let chain = 0, runs, first = null;
      while ((runs = Board.runs(g)).length) {
        chain++; if (!first) first = new Set(runs.map(x => x.k));
        const kill = new Set(), keep = [];
        for (const x of runs) { x.cells.forEach(p => kill.add(p.join())); if (x.cells.length > 3) { const p = x.cells.find(p => swapAt && swapAt.some(s => s.join() === p.join())) || x.cells[1]; keep.push([p.join(), x.cells.length > 4 ? 'all' : 'line']); } }
        const todo = [...kill], seen = new Set();
        while (todo.length) { const p = todo.pop(); if (seen.has(p)) continue; seen.add(p); const [r, c] = p.split(',').map(Number), t = g[r][c]; if (!t.sp) continue; for (let i = 0; i < Board.R; i++) for (let j = 0; j < Board.C; j++) if (t.sp === 'line' ? i === r || j === c : g[i][j].k === t.k) { const q = i + ',' + j; kill.add(q); todo.push(q); } }
        for (const [p, sp] of keep) { kill.delete(p); const [r, c] = p.split(',').map(Number); g[r][c].sp = sp; face(g[r][c]); }
        score += kill.size * 10 * chain;
        for (const p of kill) { const [r, c] = p.split(',').map(Number); g[r][c].el.classList.add('gone'); }
        head(); await wait(170); if (dead) return first;
        for (let c = 0; c < Board.C; c++) { const col = []; for (let r = Board.R - 1; r >= 0; r--) if (kill.has(r + ',' + c)) g[r][c].el.remove(); else col.push(g[r][c]); let up = 1; while (col.length < Board.R) { const t = { k: Math.floor(rnd() * 6) }; put(t, -up++, c); col.push(t); } col.forEach((t, i) => g[Board.R - 1 - i][c] = t); }
        bd.offsetWidth; draw(); await wait(190); if (dead) return first; swapAt = null;
      }
      return first;
    }
    async function trySwap(a, b) {
      if (busy || dead || b[0] < 0 || b[1] < 0 || b[0] >= Board.R || b[1] >= Board.C) return;
      busy = true; pick(null); Board.swap(g, a, b); draw(); await wait(180); if (dead) return;
      if (!Board.runs(g).length) { Board.swap(g, a, b); draw(); await wait(170); busy = false; return; }
      moves--; const [want] = clues[at], got = await resolve([a, b]); if (dead) return;
      const def = k => hooks.def(terms[k][1]);
      if (got.has(want)) { score += 200; at++; $('#gy').textContent = `Yes, ${terms[want][1]}. ${def(want)}`; }
      else { const k = [...got][0]; missed.add(want); $('#gy').textContent = `That was ${terms[k][1]}: ${def(k)}`; }
      if (at >= GOAL || moves <= 0) head();
      if (at >= GOAL || moves <= 0) { await wait(700); if (dead) return; stop(); hooks.end({ id, title, won: at >= GOAL, score, stars: at < GOAL ? 0 : missed.size + hints === 0 ? 3 : missed.size + hints < 3 ? 2 : 1, missed: [...missed].map(k => terms[k][1]) }); return; }
      const was = at < GOAL && clues[at]; const again = was && Board.moves(g).some(m => m.ks.includes(was[0])) && !got.has(want);
      if (!again && ensure()) await wait(220);
      head(); busy = false;
    }
    let down = null, drag = false;
    bd.addEventListener('pointerdown', e => { const t = e.target.closest('.tile')?.t; if (t) { down = { t, x: e.clientX, y: e.clientY }; drag = false; } });
    const move = e => { if (!down) return; const x = e.clientX - down.x, y = e.clientY - down.y; if (Math.max(Math.abs(x), Math.abs(y)) < size * .35) return; const a = find(down.t); down = null; drag = true; if (a) trySwap(a, Math.abs(x) > Math.abs(y) ? [a[0], a[1] + Math.sign(x)] : [a[0] + Math.sign(y), a[1]]); };
    const up = () => { down = null; };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('resize', fit);
    bd.addEventListener('click', e => { if (drag) { drag = false; return; } const t = e.target.closest('.tile')?.t; if (!t || busy) return; if (!sel || sel === t) return pick(sel === t ? null : t); const a = find(sel), b = find(t); if (a && b && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) trySwap(a, b); else pick(t); });
    root.querySelector('[data-g=hint]').addEventListener('click', () => { if (busy || at >= GOAL) return; const m = Board.moves(g).find(m => m.ks.includes(clues[at][0])); if (!m) return ensure(); hints++; pick(null); [m.a, m.b].forEach(p => g[p[0]][p[1]].el.classList.add('hint')); $('#gy').textContent = `Look for ${terms[clues[at][0]][1]}. Swap the two flashing tiles.`; });
    root.querySelector('[data-g=quit]').addEventListener('click', () => { stop(); hooks.quit(); });
    function stop() { dead = true; removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('resize', fit); }
    ensure(); head(); fit();
    return { stop, peek: () => ({ g, at, moves, want: clues[at]?.[0], busy }) };
  }
};
