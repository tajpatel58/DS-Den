{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  document.documentElement.classList.add('js');

  /* ---------------- Content ---------------- */
  const THEMES = [
    ['Kill the manual work', 'Automate a daily workflow or some part of your daily interactions.'],
    ['New product', 'With the data we already have, could we build something clients would want?'],
    ['Agents', 'An agent that makes life easier?'],
    ['Onboarding', 'We\'ve had some new joiners. What could we build to make onboarding smoother and less time-consuming?'],
    ['Just for fun', 'If it makes the team laugh and technically involves data, it counts.']
  ];
  $('#themes').innerHTML = THEMES.map(([t, eg]) => `<div class="theme"><h4>${t}</h4><p>${eg}</p></div>`).join('');

  const CANVAS = [
    ['The problem', 'State the problem. Who does it affect, how much, and how often?'],
    ['Your idea', 'How would you solve it? Describe it, sketch it, or show it.'],
    ['Benefits', 'Who benefits, and what\'s the return? Quantify it: hours saved, money, issues avoided.'],
    ['Difficulty', 'How hard is it to implement, and what do you need from the Dragons?'],
    ['Questions from the Dragons', 'Be ready for the grilling. The Dragons will poke holes, so know your answers.']
  ];
  $('#canvas').innerHTML = CANVAS.map(([h, p]) => `<li><b>${h}</b><p>${p}</p></li>`).join('');

  /* ---------------- Hero scene ---------------- */
  // One chair per Dragon, each with a dragon in it and a brass desk nameplate in front.
  const DRAGONS = ['Vanshita', 'Taj', 'Greg', 'Sushmita'];
  const HIDES = [
    { body: '#2f6b4f', dk: '#1b4231', belly: '#a9c99a' },  // emerald
    { body: '#8a2f22', dk: '#561a12', belly: '#e0a070' },  // crimson
    { body: '#3c5a8a', dk: '#24385a', belly: '#a9bbdb' },  // sapphire
    { body: '#6a3f86', dk: '#43285a', belly: '#cdb0de' }   // amethyst
  ];
  // Drawn in the chair's own coordinates: back 30–170 wide, seat top at y≈192, floor at y=300.
  // Left-hand parts are drawn once and mirrored for the right.
  const mirror = svg => `${svg}<g transform="translate(200 0) scale(-1 1)">${svg}</g>`;
  const dragonBack = c => mirror(`
    <path d="M72 96 C44 64 14 22 -20 -16 C-18 20 -28 50 -36 78 C-20 70 -8 78 0 96 C8 86 20 88 30 104 C40 96 54 100 62 114 Z" fill="${c.dk}" stroke="#d6ad5c" stroke-opacity=".45" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M70 98 L-20 -16 M64 104 L-36 78 M66 106 L0 96 M66 110 L30 104" stroke="${c.body}" stroke-width="2" opacity=".8"/>`);
  const dragonFront = (c, i) => {
    let belly = '';
    for (let y = 132; y <= 194; y += 12) belly += `<path d="M${86 - (y - 120) / 12} ${y} Q100 ${y + 4} ${114 + (y - 120) / 12} ${y}" stroke="${c.dk}" stroke-width="1.5" fill="none" opacity=".35"/>`;
    const claws = (x, y) => [0, 1, 2].map(k => `<path d="M${x + k * 9} ${y} l3 7 l3 -7 z" fill="#efe8dc"/>`).join('');
    return `
    <path d="M134 196 C168 200 196 214 192 246 C190 266 176 276 186 292" fill="none" stroke="${c.body}" stroke-width="12" stroke-linecap="round"/>
    <path d="M186 288 l-14 6 l15 11 l9 -18 z" fill="${c.dk}"/>
    <path d="M64 204 C56 150 62 104 100 92 C138 104 144 150 136 204 Z" fill="${c.body}"/>
    <path d="M82 202 C78 160 84 122 100 114 C116 122 122 160 118 202 Z" fill="${c.belly}" opacity=".9"/>
    ${belly}
    ${mirror(`
      <path d="M58 222 L55 262 L90 262 L88 222 Z" fill="${c.dk}"/>
      ${claws(58, 262)}
      <ellipse cx="74" cy="212" rx="27" ry="17" fill="${c.body}"/>
      <path d="M74 110 C54 120 36 140 26 170" fill="none" stroke="${c.body}" stroke-width="15" stroke-linecap="round"/>
      <circle cx="24" cy="174" r="9" fill="${c.body}"/>
      ${claws(14, 178)}`)}
    <path d="M86 98 L91 50 L109 50 L114 98 Z" fill="${c.body}"/>
    <g class="tilt"><g class="head" style="animation-delay:${-i * 1.3}s">
      ${mirror(`
        <path d="M80 6 C74 -12 62 -24 48 -30 C60 -16 64 -2 69 12 Z" fill="url(#g-brass)"/>
        <path d="M69 24 l-18 -5 l11 13 z" fill="${c.dk}"/>`)}
      <path d="M68 26 Q68 -6 100 -8 Q132 -6 132 26 Q130 52 116 60 L84 60 Q70 52 68 26 Z" fill="${c.body}"/>
      <path d="M80 40 Q100 34 120 40 Q122 62 100 66 Q78 62 80 40 Z" fill="${c.belly}" opacity=".85"/>
      <ellipse cx="93" cy="52" rx="2.4" ry="1.7" fill="${c.dk}"/><ellipse cx="107" cy="52" rx="2.4" ry="1.7" fill="${c.dk}"/>
      <circle class="puff" cx="93" cy="46" r="4" fill="#c9bfae"/><circle class="puff p2" cx="107" cy="46" r="4" fill="#c9bfae"/>
      ${mirror(`<path d="M77 13 L95 19" stroke="${c.dk}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="88" cy="24" r="13" fill="url(#g-eyeglow)"/>`)}
      <g class="eyes" style="animation-delay:${1.2 + i * 1.7}s">
        ${mirror(`<ellipse cx="88" cy="24" rx="6.5" ry="4.6" fill="#ffd36a"/><ellipse cx="88" cy="24" rx="1.6" ry="4" fill="#1a0f05"/>`)}
      </g>
    </g></g>`;
  };
  const sceneSvg = $('.scene');
  const dragonsEl = $('#dragons');
  dragonsEl.innerHTML = DRAGONS.map((name, i) => `
    <g class="dragon">
      <polygon class="beam" style="animation-delay:${0.2 + i * 0.2}s" fill="url(#g-beam)"/>
      <ellipse class="pool" fill="url(#g-pool)"/>
      <g class="seat" style="animation-delay:${0.4 + i * 0.15}s"><g class="place"><g class="lift">${dragonBack(HIDES[i % HIDES.length])}<use href="#chair"/>${dragonFront(HIDES[i % HIDES.length], i)}</g></g></g>
      <g class="plaque" style="--d:${1.5 + i * 0.45}s">
        <ellipse class="pl-shadow" fill="#000" opacity=".55"/>
        <rect class="pl-face" rx="3" fill="url(#g-brass)" stroke="#6e4f1c" stroke-width="1"/>
        <rect class="pl-shine" height="2" fill="#fff6dc" opacity=".55"/>
        <rect class="pl-inner" rx="1.5" fill="none" stroke="#6e4f1c" stroke-width="1" opacity=".6"/>
        <path class="pl-orn" fill="#6e4f1c"/>
        <text class="pl-hi" text-anchor="middle" fill="#fff3d0" opacity=".55" font-family="Cinzel, 'Trajan Pro', Georgia, serif" font-weight="800"></text>
        <text class="pl-name" text-anchor="middle" fill="#3a2508" font-family="Cinzel, 'Trajan Pro', Georgia, serif" font-weight="800"></text>
      </g>
    </g>`).join('');
  $$('.plaque', dragonsEl).forEach((pl, i) => { $$('text', pl).forEach(t => { t.textContent = DRAGONS[i]; }); });

  // Where the chairs stand, in scene units (the scene is 900 tall). Lower = closer to the bottom edge.
  const FLOOR = 812;
  // Space the chairs to the visible part of the scene, so they all fit on a phone too.
  const layoutScene = () => {
    const r = sceneSvg.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const s = Math.max(r.width / 1600, r.height / 900);   // "slice" scale
    const visibleW = Math.min(1600, r.width / s);
    const n = DRAGONS.length;
    const gap = Math.min(340, visibleW / (n + 0.1));
    // Keep the chair tops below the title block: convert its bottom edge to scene units.
    const copy = $('.hero-copy').getBoundingClientRect();
    const sceneTop = 900 - r.height / s;                  // scene is anchored to the bottom
    const copyBottom = sceneTop + (copy.bottom - r.top) / s;
    const roomH = Math.max(130, FLOOR - copyBottom - 20);  // chair + dragon is ~332 units tall (horns at y≈-32)
    const sc = Math.min(1, (gap * 0.92) / 276, roomH / 332); // and ~276 wide with wings
    const plW = Math.min(190, gap * 0.92);
    const font = Math.min(24, plW / 7.6);
    const plH = font * 2;
    $$('.dragon', dragonsEl).forEach((g, i) => {
      const cx = 800 + (i - (n - 1) / 2) * gap;
      const spread = gap * 0.62;
      g.querySelector('.beam').setAttribute('points', `${cx - 16},0 ${cx + 16},0 ${cx + spread},${FLOOR + 10} ${cx - spread},${FLOOR + 10}`);
      const pool = g.querySelector('.pool');
      pool.setAttribute('cx', cx); pool.setAttribute('cy', FLOOR + 2); pool.setAttribute('rx', gap * 0.62); pool.setAttribute('ry', 30);
      g.querySelector('.place').setAttribute('transform', `translate(${cx - 100 * sc} ${FLOOR - 300 * sc}) scale(${sc})`);
      const plY = FLOOR + 18 - plH; // plate sits on the floor in front of the chair
      const pl = g.querySelector('.plaque');
      pl.setAttribute('transform', `translate(${cx} ${plY})`);
      const sh = pl.querySelector('.pl-shadow');
      sh.setAttribute('cx', 0); sh.setAttribute('cy', plH + 2); sh.setAttribute('rx', plW * 0.58); sh.setAttribute('ry', 5);
      const face = pl.querySelector('.pl-face');
      face.setAttribute('x', -plW / 2); face.setAttribute('y', 0); face.setAttribute('width', plW); face.setAttribute('height', plH);
      const shine = pl.querySelector('.pl-shine');
      shine.setAttribute('x', -plW / 2 + 4); shine.setAttribute('y', 2); shine.setAttribute('width', plW - 8);
      const inset = Math.max(3, plH * 0.12);
      const inner = pl.querySelector('.pl-inner');
      inner.setAttribute('x', -plW / 2 + inset); inner.setAttribute('y', inset);
      inner.setAttribute('width', plW - inset * 2); inner.setAttribute('height', plH - inset * 2);
      // Small diamonds at each end of the plate.
      const o = plW / 2 - inset - font * 0.45, oy = plH / 2, d = font * 0.17;
      pl.querySelector('.pl-orn').setAttribute('d',
        [-o, o].map(x => `M${x} ${oy - d}L${x + d} ${oy}L${x} ${oy + d}L${x - d} ${oy}Z`).join(''));
      // Engraved name: a pale copy 1 unit lower reads as light catching the cut.
      const maxW = plW - inset * 2 - font * 2;
      $$('text', pl).forEach((t, k) => {
        t.setAttribute('x', 0);
        t.setAttribute('y', (plH / 2 + font * 0.36 + (k === 0 ? Math.max(0.8, font * 0.045) : 0)).toFixed(2));
        t.setAttribute('font-size', font.toFixed(1));
        t.setAttribute('letter-spacing', (font * 0.12).toFixed(2));
        t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust');
        try { if (t.getComputedTextLength() > maxW) { t.setAttribute('textLength', maxW.toFixed(1)); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); } } catch (err) { /* not rendered yet */ }
      });
    });
  };
  layoutScene();
  const sceneObs = new ResizeObserver(layoutScene);
  sceneObs.observe(sceneSvg);
  sceneObs.observe($('.hero-copy'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutScene);

  /* ---------------- Running order dial ---------------- */
  const runDial = $('#run-dial');
  if (runDial) {
    const ROUNDS = [10, 15, 10], TOTAL = 35, R = 96, C = 2 * Math.PI * R, GAP = 5;
    let acc = 0, ticks = '';
    const segs = ROUNDS.map((m, i) => {
      const len = (m / TOTAL) * C;
      const el = `<circle class="run-seg" data-i="${i}" cx="120" cy="120" r="${R}" fill="none" stroke-width="22" style="--c:var(--c${i});--len:${(len - GAP).toFixed(1)};--off:${(-acc).toFixed(1)};transition-delay:${0.3 + i * 0.35}s"/>`;
      acc += len;
      return el;
    }).join('');
    for (let m = 0; m < TOTAL; m++) {
      const a = (m / TOTAL) * 2 * Math.PI - Math.PI / 2;
      const major = m === 0 || m === 10 || m === 25;
      const r1 = 113, r2 = major ? 124 : 118;
      ticks += `<line class="run-tick${major ? ' major' : ''}" x1="${(120 + r1 * Math.cos(a)).toFixed(1)}" y1="${(120 + r1 * Math.sin(a)).toFixed(1)}" x2="${(120 + r2 * Math.cos(a)).toFixed(1)}" y2="${(120 + r2 * Math.sin(a)).toFixed(1)}"/>`;
      if (major) {
        const rl = 134;
        ticks += `<text class="run-tlabel" text-anchor="middle" dominant-baseline="middle" x="${(120 + rl * Math.cos(a)).toFixed(1)}" y="${(120 + rl * Math.sin(a)).toFixed(1)}">${m}′</text>`;
      }
    }
    runDial.innerHTML = `<circle cx="120" cy="120" r="${R}" fill="none" stroke="rgba(239,232,220,.06)" stroke-width="22"/>
      <g transform="rotate(-90 120 120)">${segs}</g>${ticks}`;

    // Hovering a row lights up its slice of the ring.
    const run = $('#run');
    $$('.run-list li', run).forEach(li => {
      const on = () => {
        const seg = runDial.querySelector(`.run-seg[data-i="${li.dataset.i}"]`);
        if (!seg) return;
        run.classList.add('hov'); seg.classList.add('hl');
      };
      const off = () => { run.classList.remove('hov'); $$('.run-seg', runDial).forEach(s => s.classList.remove('hl')); };
      li.addEventListener('mouseenter', on); li.addEventListener('mouseleave', off);
      li.addEventListener('focusin', on); li.addEventListener('focusout', off);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const rvs = $$('.rv');
  if (reduce || !('IntersectionObserver' in window)) rvs.forEach(e => e.classList.add('in'));
  else {
    const revealObs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rvs.forEach(e => revealObs.observe(e));
  }

  /* ---------------- Nav: active link + progress ---------------- */
  const sections = $$('[data-sec]');
  const links = $$('.links a');
  const bar = $('#progress');
  const currentIndex = () => {
    const y = scrollY + innerHeight * 0.35;
    let idx = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
    return idx;
  };
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    let id = sections[currentIndex()].id;
    if (id === 'close') id = 'vote';
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- Presenter keys ---------------- */
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select,[contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = currentIndex();
    const go = n => sections[Math.max(0, Math.min(n, sections.length - 1))].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    else if (e.key === 'f' || e.key === 'F') {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.().catch(() => {});
      } catch (err) { /* fullscreen unavailable */ }
    }
  });

  /* ---------------- Sound ---------------- */
  let actx = null;
  const audio = () => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (err) { actx = null; }
    return actx;
  };
  const gong = () => {
    const a = audio(); if (!a) return;
    const t = a.currentTime;
    [[147, 0.45], [294, 0.22], [441, 0.12], [698, 0.06]].forEach(([f, v]) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
      o.connect(g); g.connect(a.destination);
      o.start(t); o.stop(t + 4.1);
    });
  };

  /* ---------------- Timers ---------------- */
  $$('.timer').forEach(el => {
    let total = +el.dataset.min * 60, left = total, running = false, last = 0;
    const timeEl = $('.time', el), stateEl = $('.state', el), arc = $('.arc', el), btn = $('[data-act=toggle]', el);
    const C = 2 * Math.PI * +arc.getAttribute('r');
    arc.style.strokeDasharray = C.toFixed(2);
    const paint = () => {
      const secs = Math.ceil(left);
      timeEl.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      arc.style.strokeDashoffset = (C * (1 - left / total)).toFixed(2);
      el.classList.toggle('warn', left <= 60 && left > 0 && left < total);
      el.classList.toggle('done', left <= 0);
      stateEl.textContent = left <= 0 ? "Time's up" : running ? (left <= 60 ? 'Final minute' : 'Running') : left < total ? 'Paused' : 'Ready';
      btn.textContent = running ? 'Pause' : left <= 0 ? 'Restart' : left < total ? 'Resume' : 'Start';
    };
    const tick = now => {
      if (!running) return;
      left = Math.max(0, left - (now - last) / 1000);
      last = now;
      if (left <= 0) { running = false; gong(); }
      paint();
      if (running) requestAnimationFrame(tick);
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const act = b.dataset.act;
      if (act === 'toggle') {
        audio();
        if (left <= 0) left = total;
        running = !running;
        if (running) { last = performance.now(); requestAnimationFrame(tick); }
      } else if (act === 'reset') { running = false; left = total; }
      else if (act === 'add') { left += 60; total = Math.max(total, left); }
      else if (b.dataset.set) {
        running = false; total = left = +b.dataset.set * 60;
        $$('.chip', el).forEach(c => c.classList.toggle('on', c === b));
      }
      paint();
    });
    paint();
  });

  /* ---------------- Standings (filled by the Google Form connection) ---------------- */
  let liveStandings = null;
  const leaders = key => {
    const list = liveStandings || [];
    const max = Math.max(0, ...list.map(t => t[key]));
    return max > 0 ? list.filter(t => t[key] === max) : [];
  };
  const nameList = list => list.length ? list.map(t => t.name.trim() || 'Unnamed team').join(' & ') : 'No votes yet';
  const paintAwards = () => {
    $('[data-award=overall] .name').textContent = nameList(leaders('ov'));
    $('[data-award=creative] .name').textContent = nameList(leaders('cr'));
  };

  /* ---------------- Awards ---------------- */
  const shower = $('#shower');
  let showerTimer = 0;
  const celebrate = () => {
    if (reduce) return;
    let h = '';
    for (let i = 0; i < 50; i++) {
      h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;--d:${(2.4 + Math.random() * 2).toFixed(2)}s;--l:${(Math.random() * 1).toFixed(2)}s;--x:${(Math.random() * 120 - 60).toFixed(0)}px;opacity:${(0.4 + Math.random() * 0.6).toFixed(2)}"></i>`;
    }
    shower.innerHTML = h;
    clearTimeout(showerTimer);
    showerTimer = setTimeout(() => { shower.innerHTML = ''; }, 5500);
  };
  $$('.award').forEach(card => {
    const btn = $('.reveal', card);
    btn.addEventListener('click', () => {
      const on = card.classList.toggle('revealed');
      btn.textContent = on ? 'Hide again' : 'Reveal the winner';
      if (on) { paintAwards(); celebrate(); }
    });
  });

  /* ---------------- Google Form voting ----------------
     Colleagues vote in a Google Form on their phones. Its responses sheet is
     shared "Anyone with the link: Viewer", and this page reads it every few
     seconds and tallies the "Best overall" and "Most creative" columns.
     Works when index.html is opened in a normal browser (needs internet). */
  const SKEY = 'data-den-sheet-v1';
  const POLL_MS = 6000;
  const sheetEl = $('#sheet'), connectEl = $('#connect'), awardsEl = $('#awards');
  const LEDE_IDLE = 'Connect the voting form and its responses spreadsheet to open the vote.';
  const resetAwards = () => $$('.award').forEach(a => { a.classList.remove('revealed'); $('.reveal', a).textContent = 'Reveal the winner'; });
  const msg = $('#connect-msg'), sNote = $('#s-note');
  let sheetCfg = null, pollTimer = 0, fetching = false, sheetStructure = '';

  // Hosted inside claude.ai the page can't reach Google, so explain instead.
  if (window.claude) {
    $('#connect-form').innerHTML = '<p class="note">Google Form voting works when you open the downloaded <b>index.html</b> in your own browser. This hosted copy isn\'t allowed to read Google Sheets.</p>';
  }

  const toCsvUrl = link => {
    if (!/^https:\/\/docs\.google\.com\/spreadsheets\//.test(link)) return null;
    if (/\/pub(\?|$)|output=csv/.test(link)) return link;               // "Publish to web" CSV link
    const id = (link.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/) || [])[1];
    if (!id) return null;
    const gid = (link.match(/[#&?]gid=(\d+)/) || [])[1];
    return `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv${gid ? '&gid=' + gid : ''}`;
  };

  const parseCsv = text => {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(v => v.trim() !== ''));
  };

  // The "Teams" tab is written by form-sync.gs from the form's options.
  const teamsCsvUrl = csv => {
    const id = (csv.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/) || [])[1];
    return id ? `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=Teams` : null;
  };
  const parseTeams = text => {
    const rows = parseCsv(text);
    if (!rows.length || (rows[0][0] || '').trim().toLowerCase() !== 'team') return null; // not the Teams tab
    const names = [];
    rows.slice(1).forEach(r => { const n = (r[0] || '').trim(); if (n && !names.includes(n)) names.push(n); });
    return names;
  };
  let formTeams = null; // last good list from the Teams tab

  const tallySheet = (rows, teamNames) => {
    const head = (rows[0] || []).map(h => h.toLowerCase());
    const iOv = head.findIndex(h => h.includes('overall'));
    const iCr = head.findIndex(h => h.includes('creative'));
    if (iOv < 0 && iCr < 0) throw new Error('columns');
    const map = new Map();
    const get = name => { if (!map.has(name)) map.set(name, { id: name, name, ov: 0, cr: 0 }); return map.get(name); };
    (teamNames || []).forEach(get); // every team from the form starts at 0
    let voters = 0;
    rows.slice(1).forEach(r => {
      const ov = iOv >= 0 ? (r[iOv] || '').trim() : '';
      const cr = iCr >= 0 ? (r[iCr] || '').trim() : '';
      if (ov) get(ov).ov += 1;
      if (cr) get(cr).cr += 1;
      if (ov || cr) voters += 1;
    });
    // Form order when we have it; otherwise alphabetical. Unknown names go last.
    const order = teamNames || [];
    const list = [...map.values()].sort((a, b) => {
      const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0 || ib >= 0) return ia >= 0 ? -1 : 1;
      return a.name.localeCompare(b.name, 'en', { numeric: true });
    });
    return { voters, list };
  };

  const renderSheet = ({ voters, list }) => {
    const rowsEl3 = $('#s-rows');
    const key = list.map(t => t.name).join('\u0000');
    if (key !== sheetStructure) {
      sheetStructure = key;
      rowsEl3.innerHTML = list.map(() => `
        <div class="lrow">
          <span class="lname"></span>
          <div class="tally" data-k="ov" data-l="Best overall"><div class="bar"><i></i></div><b>0</b></div>
          <div class="tally" data-k="cr" data-l="Most creative"><div class="bar"><i></i></div><b>0</b></div>
          <span></span>
        </div>`).join('');
    }
    liveStandings = list;
    const max = Math.max(1, ...list.map(t => Math.max(t.ov, t.cr)));
    const lead = { ov: leaders('ov'), cr: leaders('cr') };
    $$('.lrow', rowsEl3).forEach((row, i) => {
      const t = list[i];
      $('.lname', row).textContent = t.name;
      $$('.tally', row).forEach(c => {
        const k = c.dataset.k;
        const b = $('b', c);
        if (b.textContent !== String(t[k])) { b.textContent = t[k]; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
        $('.bar i', c).style.width = (t[k] / max * 100) + '%';
        c.classList.toggle('lead', lead[k].includes(t));
      });
    });
    if (!list.length) rowsEl3.innerHTML = '<p class="note" style="padding:16px 0">No votes yet. Scan the code to cast the first one.</p>', sheetStructure = '';
    $('#s-voters').textContent = voters ? `${voters} ${voters === 1 ? 'vote' : 'votes'} in` : 'Waiting for votes';
    $('#s-time').textContent = 'Updated ' + new Date().toLocaleTimeString('en-GB');
    paintAwards();
  };

  const pull = async () => {
    if (!sheetCfg || fetching) return;
    fetching = true;
    try {
      const bust = u => u + (u.includes('?') ? '&' : '?') + '_=' + Date.now();
      const tUrl = teamsCsvUrl(sheetCfg.csv);
      const [res, teamsText] = await Promise.all([
        fetch(bust(sheetCfg.csv), { cache: 'no-store' }),
        tUrl ? fetch(bust(tUrl), { cache: 'no-store' }).then(r => r.ok ? r.text() : null).catch(() => null) : null
      ]);
      const text = await res.text();
      if (!res.ok || /^\s*</.test(text)) throw new Error('access');
      if (teamsText && !/^\s*</.test(teamsText)) {
        const names = parseTeams(teamsText);
        if (names && names.length) formTeams = names;
      }
      renderSheet(tallySheet(parseCsv(text), formTeams));
      sNote.textContent = formTeams ? '' : 'Teams appear here as their first vote comes in. To list every team at 0 from the start, add the team-sync script to the spreadsheet.';
    } catch (e) {
      sNote.textContent = e.message === 'columns'
        ? 'Connected, but no "Best overall" or "Most creative" column was found. Check the question titles in the form.'
        : "Couldn't read the spreadsheet. Check it's shared as \"Anyone with the link: Viewer\" and that you're online.";
    }
    fetching = false;
  };

  const startSheet = () => {
    sheetEl.hidden = false; awardsEl.hidden = false; connectEl.hidden = true;
    $('#vote .rlede').textContent = 'Scan the code or open the link, sign in with Google, and pick one team for best overall and one for most creative. One vote each.';
    const qr = $('#s-qr'); qr.innerHTML = '';
    const urlEl = $('#s-url'); urlEl.textContent = '';
    if (sheetCfg.form) {
      const a = document.createElement('a');
      a.href = sheetCfg.form; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = sheetCfg.form.replace(/^https:\/\//, '');
      urlEl.append(a);
    }
    const openBtn = $('#s-open');
    openBtn.hidden = !sheetCfg.form;
    openBtn.href = sheetCfg.form || '#';
    try { if (sheetCfg.form && window.QRCode) new window.QRCode(qr, { text: sheetCfg.form, width: 240, height: 240, colorDark: '#0b0a09', colorLight: '#efe8dc' }); } catch (err) { /* QR optional */ }
    pull();
    clearInterval(pollTimer);
    pollTimer = setInterval(pull, POLL_MS);
  };

  const stopSheet = () => {
    clearInterval(pollTimer); sheetCfg = null; liveStandings = null; sheetStructure = ''; formTeams = null;
    try { localStorage.removeItem(SKEY); } catch (err) { /* storage unavailable */ }
    sheetEl.hidden = true; awardsEl.hidden = true; connectEl.hidden = false;
    $('#s-rows').innerHTML = '';
    $('#vote .rlede').textContent = LEDE_IDLE;
    resetAwards();
    paintAwards();
  };

  $('#connect-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = $('#f-form').value.trim(), sheet = $('#f-sheet').value.trim();
    const csv = toCsvUrl(sheet);
    if (!csv) { msg.textContent = 'That spreadsheet link doesn\'t look right. Copy it from the address bar of the responses sheet.'; return; }
    if (!/^https:\/\/\S+$/.test(form)) { msg.textContent = 'Paste the form link too. It should start with https://'; return; }
    msg.textContent = '';
    sheetCfg = { form, csv };
    try { localStorage.setItem(SKEY, JSON.stringify(sheetCfg)); } catch (err) { /* storage unavailable */ }
    startSheet();
  });
  $('#s-refresh').addEventListener('click', pull);
  const disc = $('#s-disconnect');
  disc.addEventListener('click', () => {
    if (!disc.dataset.armed) {
      disc.dataset.armed = '1'; disc.textContent = 'Click again to disconnect';
      setTimeout(() => { delete disc.dataset.armed; disc.textContent = 'Disconnect'; }, 3000);
      return;
    }
    delete disc.dataset.armed; disc.textContent = 'Disconnect';
    stopSheet();
  });

  // Reconnect automatically after a refresh.
  if (!window.claude) {
    try {
      const saved = JSON.parse(localStorage.getItem(SKEY));
      if (saved && typeof saved.csv === 'string' && toCsvUrl(saved.csv)) {
        sheetCfg = { form: typeof saved.form === 'string' && /^https:\/\//.test(saved.form) ? saved.form : '', csv: saved.csv };
        $('#f-form').value = sheetCfg.form;
        startSheet();
      }
    } catch (err) { /* nothing saved */ }
  }
}

