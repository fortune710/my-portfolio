'use client';

import { useEffect } from 'react';

const EMAIL = 'contact@fortunealebiosu.dev';

const WRITING = [
  { t: 'WTF are Sitemaps??', d: 'Why should we care about sitemaps', r: 3, i: 'sitemaps', u: 'https://fortunethedev.hashnode.dev/wtf-are-sitemaps' },
  { t: 'A Beginner’s Guide to Terraform', d: 'How I switched from AWS to GCP in a matter of minutes', r: 4, i: 'terraform', u: 'https://fortunethedev.hashnode.dev/terraform-for-beginners' },
  { t: 'Making Caching Efficient', d: 'How to make the most out of caching', r: 3, i: 'caching-efficient', u: 'https://fortunethedev.hashnode.dev/making-caching-efficient' },
  { t: 'What Exactly Is Caching?', d: 'Maybe you need it, maybe you don’t', r: 4, i: 'what-is-caching', u: 'https://fortunethedev.hashnode.dev/what-exactly-is-caching' },
  { t: 'React Best Practices, Part 2', d: 'More habits to make you the best React dev you can be', r: 5, i: 'react-bp-2', u: 'https://fortunethedev.hashnode.dev/react-best-practices-2' },
  { t: 'Basics of Authentication', d: 'What exactly is authentication?', r: 3, i: 'auth', u: 'https://fortunethedev.hashnode.dev/basics-of-authentication' },
  { t: 'React Best Practices', d: 'Habits to make you the best React dev you can be', r: 4, i: 'react-bp', u: 'https://fortunethedev.hashnode.dev/react-best-practices' },
  { t: 'Level Up Your TS Game with Utility Types', d: 'TypeScript’s built-in helpers, explained', r: 3, i: 'utility-types', u: 'https://fortunethedev.hashnode.dev/utility-types-ts' },
  { t: 'React Components: The Right Way?', d: 'Writing more readable React components', r: 3, i: 'react-components', u: 'https://fortunethedev.hashnode.dev/react-components-the-right-way' },
] as const;

type Command = {
  g: string;
  label: string;
  hint: string;
  glyph: string;
  kw: string;
  run: () => void;
};

/** Ports the approved portfolio-v1 main.js behavior into the Next.js client tree. */
export function usePortfolioEffects() {
  useEffect(() => {
    const $ = <T extends Element = Element>(s: string, el: ParentNode = document) =>
      el.querySelector(s) as T | null;
    const $$ = <T extends Element = Element>(s: string, el: ParentNode = document) =>
      [...el.querySelectorAll(s)] as T[];

    const root = document.documentElement;
    const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
    const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');

    const list = $('#writing-list');
    if (list) {
      const num = (i: number) => String(i + 1).padStart(2, '0');
      list.innerHTML = WRITING.map(
        (w, i) => `
      <li class="reveal"><a href="${w.u}">
        <span class="thumb${w.i ? '' : ' thumb-fallback'}" data-n="${num(i)}">${
          w.i
            ? `<img src="/assets/writing/${w.i}.webp" width="480" height="300" alt="" loading="lazy" decoding="async">`
            : ''
        }<span class="thumb-n mono">${num(i)}</span></span>
        <span class="t">${w.t}<span class="d">${w.d}</span></span>
        <span class="r">${w.r} min <span aria-hidden="true">↗</span></span>
      </a></li>`
      ).join('');
      $$<HTMLImageElement>('.thumb img', list).forEach((img) =>
        img.addEventListener(
          'error',
          () => {
            img.parentElement?.classList.add('thumb-fallback');
            img.remove();
          },
          { once: true }
        )
      );
    }

    const toastEl = $('#toast');
    let toastTimer: ReturnType<typeof setTimeout> | undefined;
    function toast(msg: string) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
    }

    const themeBtn = $('#theme-toggle');
    function applyTheme(t: string, persist = true) {
      root.dataset.theme = t;
      if (persist) {
        try {
          localStorage.setItem('fa-theme', t);
        } catch {
          /* ignore */
        }
      }
      themeBtn?.setAttribute(
        'aria-label',
        t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
      const meta = $('meta[name="theme-color"]');
      meta?.setAttribute('content', t === 'dark' ? '#151412' : '#EDE8DD');
      const tt = $('#t-theme');
      if (tt) tt.textContent = t.toUpperCase();
    }
    function toggleTheme() {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      toast(next === 'dark' ? 'Dark theme' : 'Light theme (paper)');
    }
    themeBtn?.addEventListener('click', toggleTheme);
    applyTheme(root.dataset.theme || 'dark', false);

    const clockEl = $('#t-clock');
    const vpEl = $('#t-vp');
    const motionEl = $('#t-motion');
    const fmt = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'America/New_York',
    });
    const tick = () => {
      if (clockEl) clockEl.textContent = fmt.format(new Date());
    };
    tick();
    const clockId = setInterval(tick, 30000);
    const vp = () => {
      if (vpEl) vpEl.textContent = `${innerWidth}×${innerHeight}`;
    };
    vp();
    addEventListener('resize', vp, { passive: true });
    const motion = () => {
      if (motionEl) motionEl.textContent = reduceMQ.matches ? 'REDUCED' : 'CALM';
    };
    motion();
    reduceMQ.addEventListener?.('change', motion);
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    if (!isMac) $$('.k-mod').forEach((el) => {
      el.textContent = 'Ctrl ';
    });

    const head = $('.site-head');
    const onScroll = () => head?.classList.toggle('scrolled', scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });

    const navLinks = $$<HTMLAnchorElement>('.nav a');
    let sectionIo: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      sectionIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            navLinks.forEach((a) =>
              a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id)
            );
            navLinks.forEach((a) => {
              if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true');
            });
          });
        },
        { rootMargin: '-45% 0px -50% 0px' }
      );
      $$('main section[id]').forEach((s) => sectionIo!.observe(s));
    }

    function goTo(id: string) {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
      const h = (el.querySelector('h1, h2') || el) as HTMLElement;
      h.setAttribute('tabindex', '-1');
      h.focus({ preventScroll: true });
      history.replaceState(null, '', id === 'top' ? location.pathname : '#' + id);
    }
    const openUrl = (u: string) => {
      if (u.startsWith('mailto:')) {
        location.href = u;
        return;
      }
      window.open(u, '_blank', 'noopener');
    };

    const COMMANDS: Command[] = [
      { g: 'Go to', label: 'Home', hint: '#top', glyph: '→', kw: 'top start hero', run: () => goTo('top') },
      {
        g: 'Go to',
        label: 'Now: Trace',
        hint: '#now',
        glyph: '→',
        kw: 'current building product prelaunch review',
        run: () => goTo('now'),
      },
      {
        g: 'Go to',
        label: 'Work',
        hint: '#work',
        glyph: '→',
        kw: 'experience roles jobs career projects portfolio proof table',
        run: () => goTo('work'),
      },
      {
        g: 'Go to',
        label: 'Stack',
        hint: '#stack',
        glyph: '→',
        kw: 'tech tools languages frontend backend parts bin logos java spring fastapi',
        run: () => goTo('stack'),
      },
      {
        g: 'Go to',
        label: 'Writing',
        hint: '#writing',
        glyph: '→',
        kw: 'blog articles posts hashnode',
        run: () => goTo('writing'),
      },
      {
        g: 'Go to',
        label: 'About',
        hint: '#about',
        glyph: '→',
        kw: 'bio school graduate grad music artists spec',
        run: () => goTo('about'),
      },
      {
        g: 'Go to',
        label: 'Contact',
        hint: '#contact',
        glyph: '→',
        kw: 'email hire reach talk',
        run: () => goTo('contact'),
      },
      {
        g: 'Actions',
        label: 'Open Trace',
        hint: 'trace.fortunealebiosu.dev',
        glyph: '★',
        kw: 'trace ai review app reviewers security vibe coders launch',
        run: () => openUrl('https://trace.fortunealebiosu.dev'),
      },
      {
        g: 'Actions',
        label: 'Send an email',
        hint: 'mailto',
        glyph: '✉',
        kw: 'mail contact write',
        run: () => openUrl('mailto:' + EMAIL),
      },
      {
        g: 'Actions',
        label: 'Toggle theme',
        hint: 'dark / paper',
        glyph: '◐',
        kw: 'dark light mode color',
        run: toggleTheme,
      },
      {
        g: 'Work',
        label: 'Lonestar Space',
        hint: 'Software Engineer · 2026',
        glyph: '№',
        kw: 'role job experience data centers space infrastructure',
        run: () => goTo('experience'),
      },
      {
        g: 'Work',
        label: 'Nimbus',
        hint: 'Software Engineer · 2025–26',
        glyph: '№',
        kw: 'role job experience hirenimbus home services',
        run: () => goTo('experience'),
      },
      {
        g: 'Work',
        label: 'Adept Engineering Solutions',
        hint: 'Software Engineer · 2024–25',
        glyph: '№',
        kw: 'adept role job experience fullstack ai rag java python',
        run: () => goTo('experience'),
      },
      {
        g: 'Work',
        label: 'Ntrna Technologies',
        hint: 'Frontend Engineer · 2021–24',
        glyph: '№',
        kw: 'ntrna role job experience frontend design system react',
        run: () => goTo('experience'),
      },
      {
        g: 'Work',
        label: 'Deft',
        hint: 'Project · 2026 · AI for creators',
        glyph: '№',
        kw: 'usedeft content autopilot project',
        run: () => openUrl('https://www.usedeft.app/'),
      },
      {
        g: 'Work',
        label: 'Trace',
        hint: 'Project · 2026 · web',
        glyph: '№',
        kw: 'ai code review app reviewers security vibe coders launch project',
        run: () => openUrl('https://trace.fortunealebiosu.dev'),
      },
      {
        g: 'Work',
        label: 'Keepsafe',
        hint: 'Project · 2026 · iOS',
        glyph: '№',
        kw: 'ai diary private memories journal app store project',
        run: () => openUrl('https://apps.apple.com/us/app/keepsafe-private-ai-diary/id6757870120'),
      },
      {
        g: 'Work',
        label: 'Sonder',
        hint: 'Project · 2024 · mobile',
        glyph: '№',
        kw: 'spotify music friends project',
        run: () => openUrl('https://getsonder.vercel.app'),
      },
      {
        g: 'Work',
        label: 'DocGuard',
        hint: 'Project · 2024 · web',
        glyph: '№',
        kw: 'documents id expiry qr project',
        run: () => openUrl('https://docguard.fortunealebiosu.dev'),
      },
      ...WRITING.map((w) => ({
        g: 'Writing',
        label: w.t,
        hint: `${w.r} min read`,
        glyph: '¶',
        kw: w.d,
        run: () => openUrl(w.u),
      })),
      {
        g: 'Elsewhere',
        label: 'X',
        hint: '@alebiosuthedev',
        glyph: '↗',
        kw: 'twitter social',
        run: () => openUrl('https://x.com/alebiosuthedev'),
      },
      {
        g: 'Elsewhere',
        label: 'GitHub',
        hint: 'fortune710',
        glyph: '↗',
        kw: 'code repos source',
        run: () => openUrl('https://github.com/fortune710'),
      },
      {
        g: 'Elsewhere',
        label: 'LinkedIn',
        hint: 'fortunealebiosu',
        glyph: '↗',
        kw: 'cv resume career',
        run: () => openUrl('https://linkedin.com/in/fortunealebiosu'),
      },
      {
        g: 'Elsewhere',
        label: 'Instagram',
        hint: '@fortune_thedev',
        glyph: '↗',
        kw: 'social photos',
        run: () => openUrl('https://instagram.com/fortune_thedev'),
      },
      {
        g: 'Elsewhere',
        label: 'Hashnode blog',
        hint: 'fortunethedev',
        glyph: '↗',
        kw: 'writing all posts',
        run: () => openUrl('https://fortunethedev.hashnode.dev/'),
      },
    ];

    function fuzzy(query: string, text: string) {
      const q = query.toLowerCase(),
        t = text.toLowerCase();
      if (!q) return { score: 0, idx: [] as number[] };
      const sub = t.indexOf(q);
      if (sub !== -1) {
        const idx = Array.from({ length: q.length }, (_, i) => sub + i);
        return {
          score: 100 - sub + (sub === 0 || /\W/.test(t[sub - 1]) ? 40 : 0) + q.length * 2,
          idx,
        };
      }
      let score = 0,
        ti = 0,
        prev = -2;
      const idx: number[] = [];
      for (let qi = 0; qi < q.length; qi++) {
        const c = q[qi];
        if (c === ' ') continue;
        ti = t.indexOf(c, ti);
        if (ti === -1) return null;
        score += 1;
        if (ti === prev + 1) score += 4;
        if (ti === 0 || /\W/.test(t[ti - 1])) score += 6;
        idx.push(ti);
        prev = ti;
        ti++;
      }
      return { score: score - t.length * 0.05, idx };
    }

    function search(query: string) {
      const q = query.trim();
      if (!q) return COMMANDS.map((c) => ({ c, idx: [] as number[] }));
      const out: { c: Command; idx: number[]; s: number }[] = [];
      for (const c of COMMANDS) {
        const m = fuzzy(q, c.label);
        const words = `${c.label} ${c.kw} ${c.hint} ${c.g}`
          .toLowerCase()
          .split(/[^a-z0-9@.]+/);
        const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
        const kwHit = tokens.every((tk) => {
          const stem = tk.length > 4 ? tk.slice(0, -1) : tk;
          return words.some((w) => w.startsWith(stem));
        });
        const best =
          m && (m.score > 8 || !kwHit) ? m.score + 20 : kwHit ? 18 + (m ? m.score : 0) : null;
        if (best !== null) out.push({ c, idx: m ? m.idx : [], s: best });
      }
      return out.sort((a, b) => b.s - a.s).slice(0, 12);
    }

    const esc = (s: string) =>
      s.replace(
        /[&<>"']/g,
        (ch) =>
          ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] as string
      );
    const highlight = (label: string, idx: number[]) => {
      if (!idx.length) return esc(label);
      const set = new Set(idx);
      return [...label].map((ch, i) => (set.has(i) ? `<mark>${esc(ch)}</mark>` : esc(ch))).join('');
    };

    const dlg = $('#palette') as HTMLDialogElement | null;
    const input = $('#palette-input') as HTMLInputElement | null;
    const lb = $('#palette-list');
    const empty = $('#palette-empty') as HTMLElement | null;
    let results: { c: Command; idx: number[] }[] = [];
    let active = 0;
    let lastFocus: Element | null = null;

    function render() {
      if (!input || !lb || !empty) return;
      results = search(input.value);
      const grouped = !input.value.trim();
      let html = '',
        lastG: string | null = null;
      results.forEach((r, i) => {
        if (grouped && r.c.g !== lastG) {
          html += `<li class="palette-group" role="presentation">${esc(r.c.g)}</li>`;
          lastG = r.c.g;
        }
        html += `<li class="palette-opt" role="option" id="opt-${i}" data-i="${i}" aria-selected="${
          i === active
        }">
        <span class="g" aria-hidden="true">${r.c.glyph}</span>
        <span class="l">${highlight(r.c.label, r.idx)}</span>
        <span class="h">${esc(r.c.hint)}</span>
      </li>`;
      });
      lb.innerHTML = html;
      empty.hidden = results.length > 0;
      (lb as HTMLElement).hidden = results.length === 0;
      input.setAttribute('aria-expanded', String(results.length > 0));
      setActive(Math.min(active, Math.max(results.length - 1, 0)), false);
    }

    function setActive(i: number, scroll = true) {
      if (!input || !lb) return;
      active = i;
      $$('.palette-opt', lb).forEach((o) =>
        o.setAttribute('aria-selected', String(Number((o as HTMLElement).dataset.i) === i))
      );
      const el = $(`#opt-${i}`);
      input.setAttribute('aria-activedescendant', el ? el.id : '');
      if (el && scroll) el.scrollIntoView({ block: 'nearest' });
    }

    function openPalette() {
      if (!dlg || !input || dlg.open) return;
      lastFocus = document.activeElement;
      input.value = '';
      active = 0;
      render();
      dlg.showModal();
      input.focus();
    }
    function closePalette(restore = true) {
      if (!dlg || !dlg.open) return;
      dlg.close();
      if (restore && lastFocus && document.contains(lastFocus)) {
        (lastFocus as HTMLElement).focus({ preventScroll: true });
      }
    }
    function runActive() {
      const r = results[active];
      if (!r) return;
      const isNav = r.c.g === 'Go to';
      closePalette(!isNav);
      r.c.run();
    }

    const onInput = () => {
      active = 0;
      render();
    };
    const onInputKey = (e: KeyboardEvent) => {
      const n = results.length;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (n) setActive((active + 1) % n);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (n) setActive((active - 1 + n) % n);
      } else if (e.key === 'Home' && n) {
        e.preventDefault();
        setActive(0);
      } else if (e.key === 'End' && n) {
        e.preventDefault();
        setActive(n - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runActive();
      }
    };
    input?.addEventListener('input', onInput);
    input?.addEventListener('keydown', onInputKey);

    const onDlgKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        input?.focus();
      }
    };
    const onCancel = (e: Event) => {
      e.preventDefault();
      closePalette();
    };
    const onDlgClick = (e: MouseEvent) => {
      if (e.target === dlg) closePalette();
    };
    dlg?.addEventListener('keydown', onDlgKey);
    dlg?.addEventListener('cancel', onCancel);
    dlg?.addEventListener('click', onDlgClick as EventListener);

    const onLbMove = (e: MouseEvent) => {
      const o = (e.target as Element).closest('.palette-opt') as HTMLElement | null;
      if (o && Number(o.dataset.i) !== active) setActive(Number(o.dataset.i), false);
    };
    const onLbClick = (e: MouseEvent) => {
      const o = (e.target as Element).closest('.palette-opt') as HTMLElement | null;
      if (!o) return;
      setActive(Number(o.dataset.i), false);
      runActive();
    };
    lb?.addEventListener('mousemove', onLbMove as EventListener);
    lb?.addEventListener('click', onLbClick as EventListener);

    const openers = [$('#k-open'), ...$$('[data-open-palette]')].filter(Boolean) as HTMLElement[];
    openers.forEach((b) => b.addEventListener('click', openPalette));

    const onDocKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dlg?.open ? closePalette() : openPalette();
      } else if (
        e.key === '/' &&
        !dlg?.open &&
        document.activeElement &&
        !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
      ) {
        e.preventDefault();
        openPalette();
      }
    };
    document.addEventListener('keydown', onDocKey);

    const motionOn = () => root.classList.contains('js-motion') && !reduceMQ.matches;
    const reveals = $$('.reveal');
    function show(el: Element) {
      el.classList.add('in');
      if (el.classList.contains('ticket')) setTimeout(() => el.classList.add('is-stamping'), 700);
    }
    let rio: IntersectionObserver | undefined;
    let failsafe: ReturnType<typeof setTimeout> | undefined;
    if (motionOn() && 'IntersectionObserver' in window) {
      rio = new IntersectionObserver(
        (es) => {
          es.filter((e) => e.isIntersecting).forEach((e, k) => {
            (e.target as HTMLElement).style.setProperty('--i', String(Math.min(k, 6)));
            show(e.target);
            rio!.unobserve(e.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
      reveals.forEach((el) => rio!.observe(el));
      failsafe = setTimeout(() => {
        reveals.forEach((el) => {
          if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight) show(el);
        });
      }, 2500);
    } else {
      reveals.forEach((el) => el.classList.add('in'));
    }
    const onReduceChange = () => {
      if (reduceMQ.matches) {
        root.classList.remove('js-motion');
        reveals.forEach((el) => el.classList.add('in'));
      }
    };
    reduceMQ.addEventListener?.('change', onReduceChange);

    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const tiltCleanups: (() => void)[] = [];
    if (fine.matches) {
      $$('[data-tilt], .ticket, .proof').forEach((el) => {
        const max = el.classList.contains('ticket') ? 5 : 3.2;
        let raf = 0;
        const onMove = (e: PointerEvent) => {
          if (!motionOn()) return;
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            (el as HTMLElement).style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
            (el as HTMLElement).style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
            (el as HTMLElement).style.setProperty('--mx', (x * 100 + 50).toFixed(1) + '%');
            (el as HTMLElement).style.setProperty('--my', (y * 100 + 50).toFixed(1) + '%');
          });
        };
        const onLeave = () => {
          cancelAnimationFrame(raf);
          ['--rx', '--ry'].forEach((v) => (el as HTMLElement).style.removeProperty(v));
        };
        el.addEventListener('pointermove', onMove as EventListener, { passive: true });
        el.addEventListener('pointerleave', onLeave);
        tiltCleanups.push(() => {
          el.removeEventListener('pointermove', onMove as EventListener);
          el.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      clearInterval(clockId);
      clearTimeout(toastTimer);
      clearTimeout(failsafe);
      removeEventListener('resize', vp);
      removeEventListener('scroll', onScroll);
      reduceMQ.removeEventListener?.('change', motion);
      reduceMQ.removeEventListener?.('change', onReduceChange);
      themeBtn?.removeEventListener('click', toggleTheme);
      sectionIo?.disconnect();
      rio?.disconnect();
      input?.removeEventListener('input', onInput);
      input?.removeEventListener('keydown', onInputKey);
      dlg?.removeEventListener('keydown', onDlgKey);
      dlg?.removeEventListener('cancel', onCancel);
      dlg?.removeEventListener('click', onDlgClick as EventListener);
      lb?.removeEventListener('mousemove', onLbMove as EventListener);
      lb?.removeEventListener('click', onLbClick as EventListener);
      openers.forEach((b) => b.removeEventListener('click', openPalette));
      document.removeEventListener('keydown', onDocKey);
      tiltCleanups.forEach((fn) => fn());
    };
  }, []);
}
