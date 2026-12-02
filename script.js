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
    const f = FACES[i % FACES.length](c);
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
    ${f.body || ''}
    <path d="M86 98 L91 50 L109 50 L114 98 Z" fill="${c.body}"/>
    <g class="tilt"><g class="head" style="animation-delay:${-i * 1.3}s">
      ${mirror(`
        <path d="M80 6 C74 -12 62 -24 48 -30 C60 -16 64 -2 69 12 Z" fill="url(#g-brass)"/>
        <path d="M69 24 l-18 -5 l11 13 z" fill="${c.dk}"/>`)}
      <path d="M68 26 Q68 -6 100 -8 Q132 -6 132 26 Q130 52 116 60 L84 60 Q70 52 68 26 Z" fill="${c.body}"/>
      <path d="M80 40 Q100 34 120 40 Q122 62 100 66 Q78 62 80 40 Z" fill="${c.belly}" opacity=".85"/>
      <ellipse cx="93" cy="52" rx="2.4" ry="1.7" fill="${c.dk}"/><ellipse cx="107" cy="52" rx="2.4" ry="1.7" fill="${c.dk}"/>
      <circle class="puff" cx="93" cy="46" r="4" fill="#c9bfae"/><circle class="puff p2" cx="107" cy="46" r="4" fill="#c9bfae"/>
      ${mirror(`<circle cx="88" cy="24" r="13" fill="url(#g-eyeglow)"/>`)}
      ${f.brows}${f.eyes ? `<g class="eyes" style="animation-delay:${1.2 + i * 1.7}s">${f.eyes}</g>` : ''}${f.shades || ''}${f.mouth}
      ${f.hat || ''}
    </g></g>`;
  };
  // Each Dragon gets their own face and a few props that say something about them.
  // Eyes sit at (88,24) and (112,24); the mouth goes under the nostrils (y≈60).
  // `body` is drawn over the torso and lap, `hat` on top of the head.
  const EYE = '#ffd36a', PUPIL = '#1a0f05', MOUTH = '#2a0f08';
  const BABY = { body: '#5fae80', dk: '#3f8560', belly: '#dcefcf' };   // Vanshita's daughter: a lighter, minty hide so she stands out from mum
  const FACES = [
    // Vanshita, proud parent: beaming at her little artist, who sits on her shoulder painting a rainbow on the chair.
    c => ({
      brows: mirror(`<path d="M78 12 Q86 5 95 9" stroke="${c.dk}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
      eyes: `<ellipse cx="88" cy="24" rx="6.5" ry="5" fill="${EYE}"/><ellipse cx="91.5" cy="25.5" rx="1.7" ry="3.4" fill="${PUPIL}"/>
        <ellipse cx="112" cy="24" rx="6.5" ry="5" fill="${EYE}"/><ellipse cx="115.5" cy="25.5" rx="1.7" ry="3.4" fill="${PUPIL}"/>
        <circle cx="86.4" cy="22.4" r="1.1" fill="#fff" opacity=".85"/><circle cx="110.4" cy="22.4" r="1.1" fill="#fff" opacity=".85"/>`,
      mouth: `<path d="M87 55 Q100 69 113 55 Q100 60 87 55 Z" fill="${MOUTH}"/>
        <path d="M94 61.5 Q100 65 106 61.5 Q100 63 94 61.5 Z" fill="#c8545a"/>
        <ellipse cx="121" cy="43" rx="3.2" ry="2.4" fill="#5aa9e6" transform="rotate(-20 121 43)"/>
        <circle cx="79" cy="46" r="1.8" fill="#f2c94c"/><circle cx="82.5" cy="48.5" r="1.1" fill="#e85d5d"/>`,
      body: `
        <g class="paint">
          <path pathLength="1" d="M146 58 A12 12 0 0 1 170 58" stroke="#e85d5d" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path pathLength="1" d="M149 58 A9 9 0 0 1 167 58" stroke="#f2c94c" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path pathLength="1" d="M152 58 A6 6 0 0 1 164 58" stroke="#5aa9e6" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
        <g transform="translate(34 -110)">
        <g fill="${c.dk}" opacity=".45" transform="translate(2.5 3)"><ellipse cx="100" cy="200" rx="14" ry="15"/><circle cx="100" cy="174" r="12.5"/></g>
        <g class="baby-tail">
          <path d="M107 211 C116 222 131 224 134 213" stroke="${c.dk}" stroke-width="6.2" fill="none" stroke-linecap="round"/>
          <path d="M107 211 C116 222 131 224 134 213" stroke="${BABY.body}" stroke-width="3.8" fill="none" stroke-linecap="round"/>
          <path d="M134 205 l-5 8 l5 -2 l5 2 z" fill="${BABY.dk}" stroke="${c.dk}" stroke-width="1" stroke-linejoin="round"/>
        </g>
        ${mirror(`<path d="M90 186 l-10 -9 l2 11 z" fill="${BABY.dk}" stroke="${c.dk}" stroke-width="1" stroke-linejoin="round"/>`)}
        <ellipse cx="100" cy="200" rx="14" ry="15" fill="${BABY.body}" stroke="${c.dk}" stroke-width="1.6"/>
        <ellipse cx="100" cy="203" rx="8" ry="10" fill="${BABY.belly}"/>
        <circle cx="96" cy="206" r="1.6" fill="#e85d5d"/><circle cx="104" cy="199" r="1.3" fill="#5aa9e6"/>
        ${mirror(`<rect x="89" y="208" width="7.5" height="10" rx="3.5" fill="${BABY.body}" stroke="${c.dk}" stroke-width="1.4"/>
          <ellipse cx="92" cy="219" rx="5" ry="3.2" fill="${BABY.dk}" stroke="${c.dk}" stroke-width="1.2"/>
          <path d="M88.6 221 l1 2.4 l1 -2.4 z M92 221.6 l1 2.4 l1 -2.4 z" fill="#efe8dc"/>`)}
        ${mirror(`<path d="M92 166 l-3 -6 l6 3 z" fill="url(#g-brass)"/>`)}
        <circle cx="100" cy="174" r="12.5" fill="${BABY.body}" stroke="${c.dk}" stroke-width="1.6"/>
        <ellipse cx="100" cy="180" rx="7" ry="5" fill="${BABY.belly}"/>
        ${mirror(`<circle cx="95" cy="172" r="3.6" fill="${EYE}"/><circle cx="95.4" cy="171" r="2" fill="${PUPIL}"/><circle cx="94.4" cy="170.2" r=".8" fill="#fff"/>`)}
        <path d="M96 181 Q100 186 104 181 Z" fill="${MOUTH}"/>
        <circle cx="91" cy="179" r="1.7" fill="#f2c94c"/>
        <g class="brush">
          <path d="M110 194 L118 185" stroke="${c.dk}" stroke-width="7.4" stroke-linecap="round"/>
          <path d="M110 194 L118 185" stroke="${BABY.body}" stroke-width="5" stroke-linecap="round"/>
          <path d="M118.5 186 L124 166" stroke="#b5824a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M122.6 166.4 L125.6 167.2 L126.4 163.3 L123.6 162.5 Z" fill="#c9c4ba"/>
          <path d="M123.6 162.5 Q126.6 156 126.4 163.3 Z" fill="#e85d5d"/>
          <circle cx="118.5" cy="186" r="3" fill="${BABY.body}" stroke="${c.dk}" stroke-width="1.2"/>
        </g>
        </g>`
    }),
    // Taj, the unimpressed (and newly married): heavy lids, flat mouth, blowing a bubble of gum.
    c => ({
      brows: mirror(`<path d="M78 14 L96 15" stroke="${c.dk}" stroke-width="3.5" stroke-linecap="round"/>`),
      eyes: mirror(`<ellipse cx="88" cy="24" rx="6.5" ry="4.6" fill="${EYE}"/><ellipse cx="88" cy="26" rx="1.6" ry="2.6" fill="${PUPIL}"/>
        <path d="M81.5 24.6 A6.5 4.6 0 0 1 94.5 24.6 Z" fill="${c.body}"/>
        <path d="M81.5 24.6 L94.5 24.6" stroke="${c.dk}" stroke-width="1.8" stroke-linecap="round"/>`),
      mouth: `<path d="M89 61 Q94.5 59.5 100 61 T110 61" stroke="${MOUTH}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="116" cy="62" r="7" fill="#f29bc0" stroke="#c96a93" stroke-width="1"/>
        <ellipse cx="113.5" cy="59.5" rx="2" ry="1.3" fill="#fff" opacity=".7"/>`,
      // Just married: a wedding ring with a big sparkly diamond on his middle claw.
      body: `<g transform="translate(174 181) scale(1.6) translate(-174 -181)">
        <path d="M170.5 180.5 Q174 183 177.5 180.5" stroke="url(#g-brass)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M174 170 l4 4.5 l-4 5 l-4 -5 z" fill="#dff4ff" stroke="#8fc7e0" stroke-width=".8"/>
        <path d="M170 174.5 l8 0 M174 170 l0 9.5" stroke="#fff" stroke-width=".6" opacity=".8"/>
        <path class="twinkle" d="M181 166 l1 3 l3 1 l-3 1 l-1 3 l-1 -3 l-3 -1 l3 -1 z" fill="#fff"/></g>`
    }),
    // Greg, the farmer: straw hat with a chicken on it, wheat stalk in his grin, his dog on his lap.
    c => ({
      brows: mirror(`<path d="M78 12 Q86 6 95 10" stroke="${c.dk}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
      eyes: mirror(`<ellipse cx="88" cy="24" rx="6.5" ry="5" fill="${EYE}"/><ellipse cx="88" cy="24" rx="1.6" ry="4" fill="${PUPIL}"/>`),
      mouth: `<path d="M87 56 Q100 66 113 56" stroke="${MOUTH}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M109 59 L136 46" stroke="#e2c26a" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M134 47 l4 -5 M134 47 l6 1 M130 49 l3 -5 M130 49 l5 1.5" stroke="#e2c26a" stroke-width="1.6" stroke-linecap="round"/>`,
      hat: `
        <path d="M80 -2 Q80 -26 100 -27 Q120 -26 120 -2 Z" fill="#e6c46e"/>
        <path d="M80.5 -8 L119.5 -8 L120 -2 L80 -2 Z" fill="#8a3b2a"/>
        <ellipse cx="100" cy="-1" rx="38" ry="7" fill="#d9b45a" stroke="#a88434" stroke-width="1.2"/>
        <path d="M85 -18 l30 0 M83 -12 l34 0" stroke="#c9a24c" stroke-width="1" opacity=".7"/>
        <path d="M95 -30 l3 -7 l2 6 l3 -6 l2 7 z" fill="#d8342c"/>
        <ellipse cx="102" cy="-31" rx="11" ry="8" fill="#f6f1e6"/>
        <path d="M92 -33 Q86 -38 89 -28 Z" fill="#e8e0cf"/>
        <circle cx="110" cy="-39" r="5.5" fill="#f6f1e6"/>
        <path d="M108 -45 q1.5 -4 3 0 q1.5 -4 3 0 z" fill="#d8342c"/>
        <path d="M115 -39.5 l5 1.5 l-5 1.5 z" fill="#f0a030"/>
        <path d="M112 -36 q1.5 3.5 -.5 4.5" fill="#d8342c"/>
        <circle cx="111.8" cy="-40.5" r="1.1" fill="${PUPIL}"/>
        <path d="M101 -23 l0 5 M105 -23 l0 5" stroke="#f0a030" stroke-width="1.4"/>`,
      body: `<g transform="translate(115 -84) scale(.95)">
        <path d="M-30 290 Q-44 280 -46 266" stroke="#9a6532" stroke-width="5" fill="none" stroke-linecap="round" class="wag"/>
        <ellipse cx="-18" cy="282" rx="15" ry="18" fill="#b37a40"/>
        <ellipse cx="-14" cy="287" rx="7" ry="11" fill="#f0dcc0"/>
        <ellipse cx="-27" cy="298" rx="7" ry="3.5" fill="#9a6532"/><ellipse cx="-8" cy="298" rx="6" ry="3.5" fill="#b37a40"/>
        <circle cx="-14" cy="256" r="12" fill="#b37a40"/>
        <path d="M-25 250 Q-34 254 -29 268 Q-23 264 -22 252 Z" fill="#7a4a22"/>
        <path d="M-3 250 Q6 254 1 268 Q-5 264 -6 252 Z" fill="#7a4a22"/>
        <ellipse cx="-12" cy="262" rx="7" ry="5" fill="#f0dcc0"/>
        <ellipse cx="-12" cy="259" rx="2.4" ry="1.8" fill="${PUPIL}"/>
        <circle cx="-18" cy="252" r="1.8" fill="${PUPIL}"/><circle cx="-7" cy="252" r="1.8" fill="${PUPIL}"/>
        <path d="M-14 266 q2 7 5 0 z" fill="#e8667a"/>
        <path d="M-28 270 Q-14 276 1 270" stroke="#c0392b" stroke-width="3" fill="none"/>
        <circle cx="-13" cy="274" r="2.2" fill="url(#g-brass)"/></g>`
    }),
    // Sushmita, the boss: shades on, one brow raised, power tie and a #1 BOSS mug.
    c => ({
      brows: `<path d="M78 6 Q86 0 95 5" stroke="${c.dk}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M105 12 Q113 11 122 13" stroke="${c.dk}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      eyes: '',
      shades: `<path d="M77 17 L98 17 Q98 32 88 32 Q78 32 77 17 Z M102 17 L123 17 Q122 32 112 32 Q102 32 102 17 Z" fill="#121212" stroke="#d6ad5c" stroke-width="1.2"/>
        <path d="M98 19 L102 19" stroke="#d6ad5c" stroke-width="2"/>
        <path d="M70 18 L77 18 M123 18 L130 18" stroke="#121212" stroke-width="2"/>
        <path d="M81 20 l5 0 l-6 6 z M106 20 l5 0 l-6 6 z" fill="#fff" opacity=".45"/>`,
      mouth: `<path d="M88 59 Q101 62 112 55" stroke="${MOUTH}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M106 58 l2 3.6 l2 -4.4 z" fill="#efe8dc"/>`,
      body: `
        <path d="M93 104 L107 104 L104 112 L96 112 Z" fill="#b8282e"/>
        <path d="M96 112 L104 112 L108 158 L100 168 L92 158 Z" fill="#c9343a"/>
        <path d="M95 125 l10 -6 M94 139 l12 -7 M93 153 l14 -8" stroke="#e6c46e" stroke-width="2" opacity=".8"/>
        <path d="M86 98 L100 108 L114 98" stroke="#efe8dc" stroke-width="4" fill="none" stroke-linejoin="round"/>
        <g transform="translate(0 -9)">
        <path d="M166 146 L186 146 L184 172 L168 172 Z" fill="#f4efe6" stroke="#b8a98e" stroke-width="1"/>
        <path d="M186 151 Q195 152 194 159 Q193 166 185 166" stroke="#f4efe6" stroke-width="3" fill="none"/>
        <text x="176" y="157" text-anchor="middle" font-size="6.5" font-weight="800" font-family="Manrope, sans-serif" fill="#b8282e">#1</text>
        <text x="176" y="166" text-anchor="middle" font-size="6" font-weight="800" font-family="Manrope, sans-serif" fill="#3a2508">BOSS</text>
        <path class="steam" d="M172 140 q-3 -5 0 -10 q3 -5 0 -10" stroke="#c9bfae" stroke-width="1.6" fill="none"/>
        </g>
        <circle cx="176" cy="174" r="9" fill="${c.body}"/>`
    })
  ];
  // A little side table next to each chair with the Dragon's cash piled on it, like on the show.
  // Drawn in chair coordinates to the right of the tail (x≈206–262), standing on the floor at y=300.
  const bundle = (x, y) => `
    <path d="M${x} ${y} l4 -3 l24 0 l-4 3 z" fill="#a9cf8e"/>
    <rect x="${x}" y="${y}" width="24" height="6" fill="#6f9a5a"/>
    <path d="M${x + 24} ${y} l4 -3 l0 6 l-4 3 z" fill="#557a44"/>
    <path d="M${x + 1} ${y + 2} h22 M${x + 1} ${y + 4} h22" stroke="#4e7040" stroke-width=".6" opacity=".7"/>
    <rect x="${x + 9}" y="${y}" width="6" height="6" fill="#efe3c4"/>
    <path d="M${x + 13} ${y - 3} l4 0 l-4 3 l-4 0 z" fill="#f6edd6"/>`;
  const STACKS = [[4, 3], [1, 0], [5, 2], [6, 4]];   // bundles per stack, one pair per Dragon (Taj spent his on the wedding)
  const cashTable = i => {
    const [a, b] = STACKS[i % STACKS.length];
    const pile = (x, n) => Array.from({ length: n }, (_, k) => bundle(x + (k % 2), 220 - 6 * (k + 1))).join('');
    return `
    <g class="cash-table">
      <ellipse cx="234" cy="300" rx="22" ry="4" fill="#000" opacity=".45"/>
      <path d="M222 300 Q234 294 246 300 Z" fill="#1d150f"/>
      <rect x="231" y="226" width="6" height="72" fill="#2a1d13"/>
      <path d="M204 222 L264 222 L262 228 L206 228 Z" fill="#2a1d13"/>
      <ellipse cx="234" cy="222" rx="30" ry="5" fill="#3a2a1c" stroke="#d6ad5c" stroke-opacity=".55" stroke-width="1.2"/>
      ${pile(207, a)}${pile(232, b)}
    </g>`;
  };
  const sceneSvg = $('.scene');
  const dragonsEl = $('#dragons');
  dragonsEl.innerHTML = DRAGONS.map((name, i) => `
    <g class="dragon">
      <polygon class="beam" style="animation-delay:${0.2 + i * 0.2}s" fill="url(#g-beam)"/>
      <ellipse class="pool" fill="url(#g-pool)"/>
      <g class="seat" style="animation-delay:${0.4 + i * 0.15}s"><g class="place">${cashTable(i)}<g class="lift">${dragonBack(HIDES[i % HIDES.length])}<use href="#chair"/>${dragonFront(HIDES[i % HIDES.length], i)}</g></g></g>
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
  // Phone nav: the links fold into a dropdown behind a button showing the current section.
  const nav = $('.nav'), menuBtn = $('.menu-btn'), menuCur = $('.menu-cur');
  const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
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
    const on = links.find(a => a.classList.contains('on'));
    menuCur.textContent = on ? on.textContent : 'Menu';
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
    else if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggleMusic(); }
  });

  /* ---------------- Intro music ---------------- */
  // Tries to start on load. Browsers usually block that until the first click or key press,
  // so in that case it starts on the first interaction instead, unless you've already used the button.
  const music = $('#music'), musicBtn = $('#music-btn');
  let musicTouched = false;
  const syncMusic = () => {
    const on = !music.paused;
    musicBtn.classList.toggle('on', on);
    musicBtn.setAttribute('aria-pressed', on);
    musicBtn.title = `${on ? 'Pause' : 'Play'} music (M)`;
  };
  const toggleMusic = () => {
    musicTouched = true;
    if (music.paused) music.play().catch(() => {}); else music.pause();
  };
  ['play', 'pause', 'ended'].forEach(ev => music.addEventListener(ev, syncMusic));
  musicBtn.addEventListener('click', toggleMusic);
  const firstGesture = e => {
    removeEventListener('pointerdown', firstGesture, true);
    removeEventListener('keydown', firstGesture, true);
    if (musicTouched || !music.paused) return;
    if (e.type === 'keydown' && (e.key === 'm' || e.key === 'M')) return; // the M handler deals with it
    if (e.type === 'pointerdown' && e.target.closest('#music-btn')) return;
    music.play().catch(() => {});
  };
  music.play().then(syncMusic).catch(() => {
    addEventListener('pointerdown', firstGesture, true);
    addEventListener('keydown', firstGesture, true);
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

