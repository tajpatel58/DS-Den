{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  document.documentElement.classList.add('js');

  /* ---------------- Content ---------------- */
  const THEMES = [
    ['Reduce manual effort', 'Auto-generate the weekly report from one command.'],
    ['Quality control', 'Validation checks on every new data extract.'],
    ['Client delivery', 'A standard template for every deliverable.'],
    ['Automation', 'Scheduled retraining with an alert on drift.'],
    ['AI applications', 'An assistant that answers "have we done this before?"'],
    ['Collaboration', 'A shared internal package of our best functions.'],
    ['Knowledge sharing', 'A searchable library of past projects.'],
    ['Data and tooling', 'A one-command project template with tests and CI.']
  ];
  $('#themes').innerHTML = THEMES.map(([t, eg]) => `<div class="theme"><h4>${t}</h4><p>${eg}</p></div>`).join('');

  const CANVAS = [
    ['The problem', 'What hurts today, who feels it, and how often?'],
    ['The idea', 'What would we build? One sentence.'],
    ['Who benefits', 'The team, our clients, the wider business?'],
    ['Difficulty', 'Time, cost and skills: easy, medium or hard?'],
    ['The return', 'Hours saved, money saved, errors avoided.'],
    ['The ask', 'What do you need from the Dragons?']
  ];
  $('#canvas').innerHTML = CANVAS.map(([h, p]) => `<li><b>${h}</b><p>${p}</p></li>`).join('');

  /* ---------------- Hero scene ---------------- */
  const CX = [240, 520, 800, 1080, 1360];
  const fill = (id, html) => { const g = document.getElementById(id); if (g) g.innerHTML = html; };
  fill('beams', CX.map((x, i) =>
    `<polygon class="beam" style="animation-delay:${0.2 + i * 0.15}s" points="${x - 18},0 ${x + 18},0 ${x + 210},870 ${x - 210},870" fill="url(#g-beam)"/>`).join(''));
  fill('pools', CX.map(x => `<ellipse cx="${x}" cy="860" rx="220" ry="34" fill="url(#g-pool)"/>`).join(''));
  fill('chairs', CX.map((x, i) =>
    `<g class="seat" style="animation-delay:${0.4 + i * 0.12}s"><use href="#chair" transform="translate(${x - 115} 515) scale(1.15)"/></g>`).join(''));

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

