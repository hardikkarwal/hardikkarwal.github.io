/* ==========================================================================
   Hardik Karwal — portfolio interactions
   Vanilla JS, no dependencies. Every feature degrades gracefully without JS.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const EMAIL = 'hardikkarwal97@gmail.com';

  root.classList.add('js');

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* ---------- Theme ---------- */
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    $('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#0b0d10' : '#fbfbfa');
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  function toggleTheme() {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }
  $('#theme-toggle').addEventListener('click', toggleTheme);
  setTheme(root.getAttribute('data-theme') || 'dark');

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-toggle');
  const navLinks = $('#nav-links');
  function closeMenu() {
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });

  /* ---------- Scroll: nav state + progress ---------- */
  const nav = $('#nav');
  const bar = $('#progress-bar');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('is-scrolled', y > 8);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Active nav link ---------- */
  const linkMap = new Map($$('.nav-links a').map(a => [a.getAttribute('href').slice(1), a]));
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      linkMap.forEach(a => a.classList.remove('is-active'));
      const link = linkMap.get(entry.target.id);
      if (link) link.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => sectionObs.observe(s));

  /* ---------- Reveal on scroll (with sibling stagger) ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => {
    const siblings = $$(':scope > .reveal', el.parentElement);
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', `${Math.min(i * 0.07, 0.4)}s`);
    revealObs.observe(el);
  });

  /* ---------- Hero word rotator ---------- */
  const rotator = $('#rotator-text');
  const words = ['backend systems', 'scalable APIs', 'SaaS platforms', 'mobile apps', 'secure auth layers', 'great teams'];
  if (rotator && !reduceMotion) {
    let w = 0, c = words[0].length, deleting = true;
    const step = () => {
      const word = words[w];
      if (deleting) {
        c--;
        rotator.textContent = word.slice(0, c);
        if (c === 0) { deleting = false; w = (w + 1) % words.length; }
        setTimeout(step, 40);
      } else {
        const next = words[w];
        c++;
        rotator.textContent = next.slice(0, c);
        if (c === next.length) { deleting = true; setTimeout(step, 2200); }
        else setTimeout(step, 75);
      }
    };
    setTimeout(step, 2600);
  }

  /* ---------- Terminal typing ---------- */
  const term = $('#terminal-code');
  const yearsExp = ((Date.now() - new Date('2019-06-01')) / (365.25 * 864e5)).toFixed(1);
  // Each line is a list of [className, text] tokens.
  const script = [
    [['tk-prompt', '➜ '], ['tk-cmd', 'whoami --json']],
    [['tk-pun', '{']],
    [['tk-pun', '  '], ['tk-key', '"name"'], ['tk-pun', ': '], ['tk-str', '"Hardik Karwal"'], ['tk-pun', ',']],
    [['tk-pun', '  '], ['tk-key', '"role"'], ['tk-pun', ': '], ['tk-str', '"Engineering Lead"'], ['tk-pun', ',']],
    [['tk-pun', '  '], ['tk-key', '"experience"'], ['tk-pun', ': '], ['tk-num', yearsExp], ['tk-pun', ', '], ['tk-pun', '// years']],
    [['tk-pun', '  '], ['tk-key', '"stack"'], ['tk-pun', ': ['], ['tk-str', '"TypeScript"'], ['tk-pun', ', '], ['tk-str', '"Node.js"'], ['tk-pun', ',']],
    [['tk-pun', '            '], ['tk-str', '"NestJS"'], ['tk-pun', ', '], ['tk-str', '"React"'], ['tk-pun', ', '], ['tk-str', '"PostgreSQL"'], ['tk-pun', '],']],
    [['tk-pun', '  '], ['tk-key', '"cloud"'], ['tk-pun', ': ['], ['tk-str', '"AWS"'], ['tk-pun', ', '], ['tk-str', '"Azure"'], ['tk-pun', '],']],
    [['tk-pun', '  '], ['tk-key', '"leads"'], ['tk-pun', ': '], ['tk-num', '6'], ['tk-pun', ', '], ['tk-pun', '// engineers mentored']],
    [['tk-pun', '  '], ['tk-key', '"based"'], ['tk-pun', ': '], ['tk-str', '"Chandigarh, IN · remote"'], ['tk-pun', ',']],
    [['tk-pun', '  '], ['tk-key', '"available"'], ['tk-pun', ': '], ['tk-num', 'true']],
    [['tk-pun', '}']],
    [],
    [['tk-prompt', '➜ '], ['tk-cmd', '']],
  ];

  function renderInstant() {
    term.innerHTML = '';
    script.forEach((line, i) => {
      line.forEach(([cls, txt]) => {
        const s = document.createElement('span');
        s.className = cls; s.textContent = txt; term.appendChild(s);
      });
      if (i < script.length - 1) term.appendChild(document.createTextNode('\n'));
    });
  }

  function typeTerminal() {
    let li = 0, ti = 0, ci = 0, span = null;
    const tick = () => {
      if (li >= script.length) return;
      const line = script[li];
      if (ti >= line.length) {
        if (li < script.length - 1) term.appendChild(document.createTextNode('\n'));
        li++; ti = 0; ci = 0; span = null;
        // Pause after the command, then "print" output faster.
        return setTimeout(tick, li === 1 ? 450 : 60);
      }
      const [cls, txt] = line[ti];
      if (!span) { span = document.createElement('span'); span.className = cls; term.appendChild(span); }
      const isCmd = li === 0;
      if (isCmd) {
        span.textContent = txt.slice(0, ++ci);
        if (ci >= txt.length) { ti++; ci = 0; span = null; }
        setTimeout(tick, cls === 'tk-cmd' ? 55 + Math.random() * 60 : 0);
      } else {
        span.textContent = txt; ti++; span = null;
        setTimeout(tick, 12);
      }
    };
    term.textContent = '';
    setTimeout(tick, 700);
  }
  if (term) reduceMotion ? renderInstant() : typeTerminal();

  /* ---------- Terminal tilt + background glow follow the pointer ---------- */
  const terminal = $('.terminal');
  const glow = $('.bg-glow');
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let raf = null, px = 0, py = 0;
    window.addEventListener('pointermove', e => {
      px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        glow.style.setProperty('--mx', `${px}px`);
        glow.style.setProperty('--my', `${py}px`);
        if (terminal && window.innerWidth > 1024) {
          const r = terminal.getBoundingClientRect();
          const dx = (px - (r.left + r.width / 2)) / window.innerWidth;
          const dy = (py - (r.top + r.height / 2)) / window.innerHeight;
          terminal.style.setProperty('--ry', `${(-6 + dx * 10).toFixed(2)}deg`);
          terminal.style.setProperty('--rx', `${(3 - dy * 8).toFixed(2)}deg`);
        }
      });
    }, { passive: true });
  }

  /* ---------- Count-up stats ---------- */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      countObs.unobserve(el);
      if (reduceMotion) { el.textContent = target + suffix; return; }
      const dur = 1400, start = performance.now();
      const frame = now => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* ---------- Local time ---------- */
  const timeEl = $('#local-time');
  function updateTime() {
    try {
      const t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
      timeEl.textContent = `${t} IST`;
    } catch (e) { timeEl.textContent = 'IST (UTC+5:30)'; }
  }
  updateTime();
  setInterval(updateTime, 30000);

  /* ---------- "Present" role duration ---------- */
  $$('[data-start]').forEach(el => {
    const [y, m] = el.dataset.start.split('-').map(Number);
    const now = new Date();
    let months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1;
    const yrs = Math.floor(months / 12), mos = months % 12;
    const parts = [];
    if (yrs) parts.push(`${yrs} yr${yrs > 1 ? 's' : ''}`);
    if (mos) parts.push(`${mos} mo${mos > 1 ? 's' : ''}`);
    if (parts.length) el.textContent += ` (${parts.join(' ')})`;
  });

  /* ---------- Experience tabs (WAI-ARIA tabs pattern) ---------- */
  const tablist = $('.exp-tabs');
  const tabs = $$('[role="tab"]', tablist);
  const indicator = $('.exp-indicator');
  const mobileTabs = () => window.matchMedia('(max-width: 820px)').matches;

  function moveIndicator(tab) {
    if (mobileTabs()) {
      indicator.style.height = '';
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    } else {
      indicator.style.width = '';
      indicator.style.height = `${tab.offsetHeight}px`;
      indicator.style.transform = `translateY(${tab.offsetTop}px)`;
    }
  }
  function selectTab(tab, focus = true) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    moveIndicator(tab);
    if (mobileTabs()) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  tabs.forEach(t => t.addEventListener('click', () => selectTab(t)));
  tablist.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (e.key in keys) next = tabs[(i + keys[e.key] + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); selectTab(next); }
  });
  const currentTab = () => tabs.find(t => t.getAttribute('aria-selected') === 'true');
  requestAnimationFrame(() => moveIndicator(currentTab()));
  window.addEventListener('resize', () => moveIndicator(currentTab()));
  document.fonts && document.fonts.ready.then(() => moveIndicator(currentTab()));

  /* ---------- Work filters ---------- */
  const chips = $$('.work-filters .chip');
  const cards = $$('.work-card');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    cards.forEach(card => {
      const show = f === 'all' || card.dataset.cats.split(' ').includes(f);
      card.classList.toggle('is-hidden', !show);
      if (show) { card.classList.add('is-in'); card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'fadeUp .45s var(--ease)'; }
    });
  }));

  /* ---------- Card spotlight ---------- */
  cards.forEach(card => card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--cx', `${e.clientX - r.left}px`);
    card.style.setProperty('--cy', `${e.clientY - r.top}px`);
  }));

  /* ---------- Skills readout ---------- */
  const readout = $('.skill-readout');
  const rName = $('#readout-name');
  const rWhere = $('#readout-where');
  const skills = $$('.skill');
  function showSkill(btn) {
    skills.forEach(s => s.classList.toggle('is-active', s === btn));
    rName.textContent = btn.textContent;
    rWhere.textContent = btn.dataset.used;
    readout.classList.remove('flash'); readout.offsetWidth; readout.classList.add('flash');
  }
  skills.forEach(btn => {
    btn.addEventListener('mouseenter', () => showSkill(btn));
    btn.addEventListener('focus', () => showSkill(btn));
    btn.addEventListener('click', () => showSkill(btn));
  });

  /* ---------- Copy email ---------- */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (e) {
      const ta = Object.assign(document.createElement('textarea'), { value: EMAIL });
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    toast('Email copied to clipboard');
    const btn = $('#copy-email'), hint = $('#copy-hint');
    btn.classList.add('copied'); hint.textContent = 'Copied ✓';
    setTimeout(() => { btn.classList.remove('copied'); hint.textContent = 'Click to copy'; }, 2000);
  }
  $('#copy-email').addEventListener('click', copyEmail);

  /* ---------- Command palette ---------- */
  const palette = $('#palette');
  const pInput = $('#palette-input');
  const pList = $('#palette-list');
  let lastFocus = null, active = 0, filtered = [];

  const go = id => () => {
    const el = document.getElementById(id);
    el && el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  };
  const open = url => () => window.open(url, '_blank', 'noopener');
  const commands = [
    { group: 'Navigate', label: 'Home', hint: 'top', run: go('top') },
    { group: 'Navigate', label: 'Experience', hint: '01', run: go('experience') },
    { group: 'Navigate', label: 'Selected work', hint: '02', run: go('work') },
    { group: 'Navigate', label: 'Skills & toolbox', hint: '03', run: go('skills') },
    { group: 'Navigate', label: 'How I work', hint: '04', run: go('approach') },
    { group: 'Navigate', label: 'Contact', hint: '05', run: go('contact') },
    { group: 'Actions', label: 'Copy email address', hint: EMAIL, run: copyEmail },
    { group: 'Actions', label: 'Send an email', hint: 'mailto', run: () => { location.href = `mailto:${EMAIL}?subject=Hello%20Hardik`; } },
    { group: 'Actions', label: 'Download résumé (PDF)', hint: 'pdf', run: () => { const a = document.createElement('a'); a.href = 'Hardik_Karwal_Resume.pdf'; a.download = ''; a.click(); } },
    { group: 'Actions', label: 'Toggle light / dark theme', hint: 'theme', run: toggleTheme },
    { group: 'Links', label: 'LinkedIn', hint: 'linkedin.com/in/hardik-karwal', run: open('https://www.linkedin.com/in/hardik-karwal') },
    { group: 'Links', label: 'GitHub', hint: 'github.com/hardikkarwal', run: open('https://github.com/hardikkarwal') },
  ];
  // Let people jump straight to a company from the palette.
  tabs.forEach(t => commands.push({
    group: 'Experience', label: $('.tab-co', t).textContent, hint: $('.tab-yr', t).textContent,
    run: () => { go('experience')(); selectTab(t, false); }
  }));

  function render() {
    const q = pInput.value.trim().toLowerCase();
    filtered = commands.filter(c => !q || `${c.group} ${c.label} ${c.hint}`.toLowerCase().includes(q));
    active = Math.min(active, Math.max(filtered.length - 1, 0));
    pList.innerHTML = '';
    if (!filtered.length) {
      pList.innerHTML = '<li class="palette-empty">No results. Try “email” or “experience”.</li>';
      pInput.removeAttribute('aria-activedescendant');
      return;
    }
    let group = null;
    filtered.forEach((c, i) => {
      if (c.group !== group) {
        group = c.group;
        const g = document.createElement('li');
        g.className = 'palette-group'; g.textContent = group; g.setAttribute('role', 'presentation');
        pList.appendChild(g);
      }
      const li = document.createElement('li');
      li.className = 'palette-item'; li.id = `pi-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === active));
      li.innerHTML = '<span></span><span class="pi-hint"></span>';
      li.firstChild.textContent = c.label;
      li.lastChild.textContent = c.hint;
      li.addEventListener('mousemove', () => { if (active !== i) { active = i; highlight(); } });
      li.addEventListener('click', () => runCmd(i));
      pList.appendChild(li);
    });
    highlight();
  }
  function highlight() {
    $$('.palette-item', pList).forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    const cur = $(`#pi-${active}`);
    if (cur) { pInput.setAttribute('aria-activedescendant', cur.id); cur.scrollIntoView({ block: 'nearest' }); }
  }
  function runCmd(i) {
    const c = filtered[i];
    if (!c) return;
    closePalette(false);
    c.run();
  }
  function openPalette() {
    lastFocus = document.activeElement;
    palette.hidden = false;
    document.body.style.overflow = 'hidden';
    pInput.value = ''; active = 0; render();
    requestAnimationFrame(() => pInput.focus());
  }
  function closePalette(restore = true) {
    palette.hidden = true;
    document.body.style.overflow = '';
    if (restore && lastFocus) lastFocus.focus();
  }

  pInput.addEventListener('input', () => { active = 0; render(); });
  pInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(filtered.length, 1); highlight(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + filtered.length) % Math.max(filtered.length, 1); highlight(); }
    else if (e.key === 'Enter') { e.preventDefault(); runCmd(active); }
    else if (e.key === 'Tab') { e.preventDefault(); } // keep focus trapped in the dialog
  });
  palette.addEventListener('click', e => { if (e.target.hasAttribute('data-close')) closePalette(); });
  $('#open-palette').addEventListener('click', openPalette);

  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.hidden ? openPalette() : closePalette();
    } else if (e.key === '/' && !typing && palette.hidden) {
      e.preventDefault(); openPalette();
    } else if (e.key === 'Escape') {
      if (!palette.hidden) closePalette();
      else closeMenu();
    }
  });

  const kbdLabel = isMac ? '⌘ K' : 'Ctrl K';
  ['#kbd-hint', '#kbd-hint-2'].forEach(s => { const el = $(s); if (el) el.textContent = kbdLabel; });

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- A small hello for the curious ---------- */
  console.log('%chk.%c  Hi there, fellow dev 👋  Like what you see? → ' + EMAIL,
    'font:700 20px monospace;color:#5eead4', 'font:14px sans-serif;color:inherit');
})();
