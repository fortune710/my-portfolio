'use client';

import type React from 'react';

import type { WritingPost } from '@/utils/hashnode';
import { HASHNODE_HOME } from '@/utils/hashnode';

import WritingList from './WritingList';
import { usePortfolioEffects } from './use-portfolio-effects';

export default function Portfolio({ writing }: { writing: WritingPost[] }) {
  usePortfolioEffects(writing);

  return (
    <>

    <a className="skip" href="#main">Skip to content</a>

    {/* Fills the notch/status-bar inset under viewport-fit=cover so list content
        cannot paint above the sticky header. Height is 0 when the inset is 0. */}
    <div className="safe-top" aria-hidden="true"></div>

    {/* Telemetry strip: only true, observable facts (clock, viewport, motion pref, theme). No fake counters. */}
    <div className="telemetry" aria-label="Site status">
      <span className="tag"><b>ET::</b><span id="t-clock">--:--</span></span>
      <span className="tag"><b>NOW::</b>BUILDING TRACE</span>
      <span className="tag hide-sm"><b>VIEWPORT::</b><span id="t-vp">--</span></span>
      <span className="tag hide-sm"><b>MOTION::</b><span id="t-motion">--</span></span>
      <span className="tag hide-sm"><b>THEME::</b><span id="t-theme">--</span></span>
    </div>

    <header className="site-head">
      <a className="mark" href="#top" aria-label="Fortune Alebiosu, home">
        <svg className="mark-svg" viewBox="0 0 321 454" width="21" height="30" aria-hidden="true" focusable="false"><polygon fill="currentColor" points="5,14 96,165 62,167 62,436 182,436 182,287 184,285 310,286 218,133 308,131 293,14"/></svg>
      </a>
      <nav className="nav" aria-label="Primary">
        <a href="#now">Now</a>
        <a href="#work">Work</a>
        <a href="#stack">Stack</a>
        <a href="#writing">Writing</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="head-actions">
        <button className="k-trigger" type="button" id="k-open" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <span className="k-label">Search</span>
          <kbd className="k-kbd"><span className="k-mod">⌘</span>K</kbd>
        </button>
        <button className="icon-btn" type="button" id="theme-toggle" aria-label="Switch to light theme">
          <svg className="i-sun" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <svg className="i-moon" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </header>

    <main id="main">
      {/* HERO: one vertical stack. status → headline → intro → CTAs → job ticket. */}
      <section className="hero" id="top" aria-labelledby="hero-title">
        <p className="status mono"><span className="status-dot" aria-hidden="true"></span>Now building Trace <span className="sep" aria-hidden="true">/</span> <span className="status-sub">pre-launch</span></p>
        <p className="kicker">Fortune Alebiosu <span aria-hidden="true">/</span> Product engineer</p>
        <h1 id="hero-title"><span className="w"><span style={{'--wi': '0'} as React.CSSProperties}>I</span></span> <span className="w"><span style={{'--wi': '1'} as React.CSSProperties}>build</span></span> <span className="w"><span style={{'--wi': '2'} as React.CSSProperties}>software</span></span> <span className="w"><span style={{'--wi': '3'} as React.CSSProperties}>for</span></span> <span className="w"><span style={{'--wi': '4'} as React.CSSProperties}>people</span></span> <span className="w"><span style={{'--wi': '5'} as React.CSSProperties}>with</span></span> <span className="w"><span style={{'--wi': '6'} as React.CSSProperties}>more</span></span> <span className="w"><span style={{'--wi': '7'} as React.CSSProperties}>ideas</span></span> <span className="w"><span style={{'--wi': '8'} as React.CSSProperties}>than&nbsp;hours.</span></span></h1>
        <p className="lede">
          Fullstack, product-minded. I take ideas from first sketch to shipped, on web and mobile, with AI where it earns its place.
          Now: <a href="https://trace.fortunealebiosu.dev" className="ink">Trace</a>, a pre-launch review by specialist AI reviewers.
          Before it: <a href="https://www.usedeft.app/" className="ink">Deft</a>, <a href="https://apps.apple.com/us/app/keepsafe-private-ai-diary/id6757870120" className="ink">Keepsafe</a>, <a href="https://getsonder.vercel.app" className="ink">Sonder</a> and <a href="https://docguard.fortunealebiosu.dev" className="ink">DocGuard</a>.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="https://trace.fortunealebiosu.dev">Open Trace <span aria-hidden="true">↗</span></a>
          <a className="btn" href="#work">See the work</a>
          <button className="btn btn-ghost" type="button" data-open-palette>
            or press <kbd><span className="k-mod">⌘</span>K</kbd>
          </button>
        </div>

        <span className="hero-guide" aria-hidden="true"></span>

        {/* Signature moment: the job ticket. Hover/focus to "press check": crop marks + approval stamp. */}
        <a className="ticket reveal" href="#now" aria-label="Job ticket: Trace, currently in press. Jump to the Trace section.">
          <span className="crop tl" aria-hidden="true"></span><span className="crop tr" aria-hidden="true"></span>
          <span className="crop bl" aria-hidden="true"></span><span className="crop br" aria-hidden="true"></span>
          <span className="ticket-row mono"><span>JOB №&nbsp;005</span><span>TRACE</span></span>
          <span className="ticket-title">Trace</span>
          <span className="ticket-sub">Review your app before the world does</span>
          <dl className="ticket-meta mono">
            <div><dt>Client</dt><dd>Vibe coders</dd></div>
            <div><dt>Status</dt><dd>Pre-launch</dd></div>
            <div><dt>Where</dt><dd>trace.fortunealebiosu.dev</dd></div>
          </dl>
          <span className="ticket-perf" aria-hidden="true"></span>
          <span className="ticket-foot mono"><span>Press check →</span><span>2026</span></span>
          <span className="stamp" aria-hidden="true">Now<br />building</span>
        </a>
      </section>

      {/* NOW / TRACE */}
      <section className="section" id="now" aria-labelledby="now-title">
        <header className="section-head reveal">
          <p className="eyebrow mono">01 — Now</p>
          <h2 id="now-title">Trace</h2>
        </header>
        <div className="feature reveal">
          <figure className="feature-shot plate">
            <img className="pos-c" src="/assets/trace.webp" width="1200" height="750" alt="Trace homepage artwork: “Review your app before the world does”, with a critical security finding from the Sentinel reviewer and Accept and Dismiss buttons." loading="lazy" decoding="async" />
            <figcaption className="mono">trace.fortunealebiosu.dev</figcaption>
          </figure>
          <div className="feature-copy">
            <p className="big">Review your app before the world does.</p>
            <p>AI got you to a working app fast. Specialist AI reviewers flag what could cost you and your users, so you can fix it before launch.</p>
            <p>It’s a pre-launch review for vibe coders.</p>
            <ul className="chips mono" aria-label="What Trace is">
              <li>Pre-launch review</li><li>Specialist AI reviewers</li><li>Vibe coders</li>
            </ul>
            <a className="btn btn-primary" href="https://trace.fortunealebiosu.dev">Visit Trace <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      {/* WORK: the proof table */}
      <section className="section" id="work" aria-labelledby="work-title">
        <header className="section-head reveal">
          <p className="eyebrow mono">02 — Work</p>
          <h2 id="work-title">The proof table</h2>
          <p className="section-note">Where I’ve worked and what I’ve shipped.</p>
        </header>


        {/* EXPERIENCE ledger. Source: Fortune's public LinkedIn profile (linkedin.com/in/fortunealebiosu); wording condensed, no metrics added.
             Nimbus: LinkedIn lists no description for this role, so the summary describes the company (from hirenimbus.com) rather than claiming duties. */}
        <div className="subhead reveal" id="experience" tabIndex={-1}>
          <h3>Experience</h3><span className="mono">4 roles</span>
        </div>
        <ol className="jobs" role="list">
          <li className="job reveal">
            <p className="job-when mono">Jun – Sep 2026</p>
            <div className="job-main">
              <h4 className="job-role">Software Engineer</h4>
              <a className="job-co stretch" href="https://lonestar.space">Lonestar Space <span aria-hidden="true">↗</span></a>
            </div>
            <p className="job-desc">Worked on infrastructure for data centers in space at Lonestar, which builds sovereign, secure orbital data storage.</p>
          </li>
          <li className="job reveal">
            <p className="job-when mono">Nov 2025 – Feb 2026</p>
            <div className="job-main">
              <h4 className="job-role">Software Engineer</h4>
              <a className="job-co stretch" href="https://hirenimbus.com">Nimbus <span aria-hidden="true">↗</span></a>
            </div>
            <p className="job-desc">Engineering at Nimbus (HireNimbus), a home-services platform that matches homeowners with vetted local pros.</p>
          </li>
          <li className="job reveal">
            <p className="job-when mono">Sep 2024 – Aug 2025</p>
            <div className="job-main">
              <h4 className="job-role">Software Engineer</h4>
              <a className="job-co stretch" href="https://www.adeptengr.com">Adept Engineering Solutions <span aria-hidden="true">↗</span></a>
            </div>
            <p className="job-desc">Worked across the stack on internal and customer-facing systems: React and TypeScript interfaces, Java REST APIs on microservices, and Python agentic workflows using LLMs and RAG.</p>
          </li>
          <li className="job reveal">
            <p className="job-when mono">Aug 2021 – Mar 2024</p>
            <div className="job-main">
              <h4 className="job-role">Frontend Engineer</h4>
              <a className="job-co stretch" href="https://www.linkedin.com/company/ntrna-technologies-ltd">Ntrna Technologies <span aria-hidden="true">↗</span></a>
            </div>
            <p className="job-desc">Built the frontend of a student-internship platform: a reusable design system in React, TypeScript and shadcn/ui, performance work, and real-time messaging and notifications.</p>
          </li>
        </ol>

        <div className="subhead reveal" id="projects" tabIndex={-1}>
          <h3>Projects</h3><span className="mono">Shipped, newest first</span>
        </div>
        <ol className="proofs" role="list">
          <li className="proof reveal" style={{'--tilt': '-1.8deg'} as React.CSSProperties}>
            <a href="https://www.usedeft.app/" className="proof-link">
              <span className="proof-plate plate">
                <img className="pos-c" src="/assets/deft-canva.webp" width="1200" height="650" alt="The Deft Content Engine board: a four-column pipeline of planned posts on an amber background." loading="lazy" decoding="async" />
              </span>
              <span className="proof-meta mono"><span>№ 003</span><span>AI product · 2026</span></span>
              <span className="proof-head"><img className="logo" src="/assets/logos/deft.webp" width="44" height="44" alt="" loading="lazy" decoding="async" /><span className="proof-title">Deft <span aria-hidden="true">↗</span></span></span>
              <span className="proof-desc">An AI operator that plans, scripts and reviews content for creators with day jobs.</span>
            </a>
          </li>
          <li className="proof reveal" style={{'--tilt': '1.4deg'} as React.CSSProperties}>
            <a href="https://apps.apple.com/us/app/keepsafe-private-ai-diary/id6757870120" className="proof-link">
              <span className="proof-plate plate">
                <img className="pos-c" src="/assets/keepsafe.webp" width="1200" height="750" alt="Keepsafe onboarding artwork: a grid of photo memories beside a torn-paper collage." loading="lazy" decoding="async" />
              </span>
              <span className="proof-meta mono"><span>№ 004</span><span>iOS app · 2026</span></span>
              <span className="proof-head"><img className="logo" src="/assets/logos/keepsafe.webp" width="44" height="44" alt="" loading="lazy" decoding="async" /><span className="proof-title">Keepsafe <span aria-hidden="true">↗</span></span></span>
              <span className="proof-desc">A private, AI-powered diary for the moments too real for social media. Capture photos, video and voice notes, share only with your crew, and search by feeling.</span>
            </a>
          </li>
          <li className="proof reveal" style={{'--tilt': '-1deg'} as React.CSSProperties}>
            <a href="https://getsonder.vercel.app" className="proof-link">
              <span className="proof-plate plate">
                <img src="/assets/sonder.webp" width="1200" height="750" alt="Sonder landing page: “Discover your music tribe”, with a phone mockup of a listening profile." loading="lazy" decoding="async" />
              </span>
              <span className="proof-meta mono"><span>№ 001</span><span>Mobile app · 2024</span></span>
              <span className="proof-head"><img className="logo" src="/assets/logos/sonder.webp" width="44" height="44" alt="" loading="lazy" decoding="async" /><span className="proof-title">Sonder <span aria-hidden="true">↗</span></span></span>
              <span className="proof-desc">Make friends through your Spotify taste. Sonder matches you with the people whose listening is closest to yours.</span>
            </a>
          </li>
          <li className="proof reveal" style={{'--tilt': '2deg'} as React.CSSProperties}>
            <a href="https://docguard.fortunealebiosu.dev" className="proof-link">
              <span className="proof-plate plate">
                <img className="pos-c" src="/assets/docguard.webp" width="1200" height="750" alt="DocGuard product mockup: two phones showing a National ID under My Cards, and an Inbox of driver’s license renewal reminders." loading="lazy" decoding="async" />
              </span>
              <span className="proof-meta mono"><span>№ 002</span><span>Web app · 2024</span></span>
              <span className="proof-head"><img className="logo" src="/assets/logos/docguard.webp" width="44" height="44" alt="" loading="lazy" decoding="async" /><span className="proof-title">DocGuard <span aria-hidden="true">↗</span></span></span>
              <span className="proof-desc">A safe home for personal documents and ID cards, with expiry reminders and QR-code scanning.</span>
            </a>
          </li>
          <li className="proof proof-more reveal" style={{'--tilt': '0.8deg'} as React.CSSProperties}>
            <a href="https://github.com/fortune710" className="proof-link">
              <span className="proof-plate plate type-card tc-more" aria-hidden="true">
                <span className="tc-word">+&nbsp;more</span><span className="tc-sub mono">github.com/fortune710</span>
              </span>
              <span className="proof-meta mono"><span>Archive</span><span>Code</span></span>
              <span className="proof-head"><span className="proof-title">Everything else <span aria-hidden="true">↗</span></span></span>
              <span className="proof-desc">Experiments, side projects and the source behind a lot of the above, on GitHub.</span>
            </a>
          </li>
        </ol>
      </section>

      {/* STACK: parts-bin / type-specimen grid of official marks */}
      <section className="section stack" id="stack" aria-labelledby="stack-title">
        <header className="section-head reveal">
          <p className="eyebrow mono">03 — Stack</p>
          <h2 id="stack-title">The parts bin</h2>
          <p className="section-note">The tools I reach for, grouped the way I use them. Hover a mark to pull it off the shelf.</p>
        </header>
        <div className="bin">
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-languages">Languages <span>01</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://www.typescriptlang.org"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg></span><span className="part-name mono">TypeScript</span></a></li>
              <li className="part reveal"><a href="https://www.python.org"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/></svg></span><span className="part-name mono">Python</span></a></li>
              <li className="part reveal"><a href="https://www.java.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path fill="currentColor" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="currentColor" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/><path fill="currentColor" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/><path fill="currentColor" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"/><path fill="currentColor" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/></svg></span><span className="part-name mono">Java</span></a></li>
            </ul>
          </div>
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-frontend">Frontend <span>02</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://react.dev"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"/></svg></span><span className="part-name mono">React</span></a></li>
              <li className="part reveal"><a href="https://nextjs.org"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"/></svg></span><span className="part-name mono">Next.js</span></a></li>
              <li className="part reveal"><a href="https://tailwindcss.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/></svg></span><span className="part-name mono">Tailwind</span></a></li>
            </ul>
          </div>
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-backend">Backend <span>03</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://nodejs.org"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/></svg></span><span className="part-name mono">Node.js</span></a></li>
              <li className="part reveal"><a href="https://expressjs.com"><span className="part-mark part-wide" aria-hidden="true"><svg width="44" height="28" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"/></svg></span><span className="part-name mono">Express</span></a></li>
              <li className="part reveal"><a href="https://spring.io/projects/spring-boot"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="m23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z"/></svg></span><span className="part-name mono">Spring Boot</span></a></li>
              <li className="part reveal"><a href="https://fastapi.tiangolo.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896"/></svg></span><span className="part-name mono">FastAPI</span></a></li>
            </ul>
          </div>
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-mobile">Mobile <span>04</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://reactnative.dev"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"/></svg></span><span className="part-name mono">React Native</span></a></li>
            </ul>
          </div>
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-data">Data <span>05</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://www.postgresql.org"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"/></svg></span><span className="part-name mono">PostgreSQL</span></a></li>
              <li className="part reveal"><a href="https://www.mysql.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z"/></svg></span><span className="part-name mono">MySQL</span></a></li>
              <li className="part reveal"><a href="https://www.prisma.io"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M21.8068 18.2848L13.5528.7565c-.207-.4382-.639-.7273-1.1286-.7541-.5023-.0293-.9523.213-1.2062.6253L2.266 15.1271c-.2773.4518-.2718 1.0091.0158 1.4555l4.3759 6.7786c.2608.4046.7127.6388 1.1823.6388.1332 0 .267-.0188.3987-.0577l12.7019-3.7568c.3891-.1151.7072-.3904.8737-.7553s.1633-.7828-.0075-1.1454zm-1.8481.7519L9.1814 22.2242c-.3292.0975-.6448-.1873-.5756-.5194l3.8501-18.4386c.072-.3448.5486-.3996.699-.0803l7.1288 15.138c.1344.2856-.019.6224-.325.7128z"/></svg></span><span className="part-name mono">Prisma</span></a></li>
              <li className="part reveal"><a href="https://firebase.google.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M19.455 8.369c-.538-.748-1.778-2.285-3.681-4.569-.826-.991-1.535-1.832-1.884-2.245a146 146 0 0 0-.488-.576l-.207-.245-.113-.133-.022-.032-.01-.005L12.57 0l-.609.488c-1.555 1.246-2.828 2.851-3.681 4.64-.523 1.064-.864 2.105-1.043 3.176-.047.241-.088.489-.121.738-.209-.017-.421-.028-.632-.033-.018-.001-.035-.002-.059-.003a7.46 7.46 0 0 0-2.28.274l-.317.089-.163.286c-.765 1.342-1.198 2.869-1.252 4.416-.07 2.01.477 3.954 1.583 5.625 1.082 1.633 2.61 2.882 4.42 3.611l.236.095.071.025.003-.001a9.59 9.59 0 0 0 2.941.568q.171.006.342.006c1.273 0 2.513-.249 3.69-.742l.008.004.313-.145a9.63 9.63 0 0 0 3.927-3.335c1.01-1.49 1.577-3.234 1.641-5.042.075-2.161-.643-4.304-2.133-6.371m-7.083 6.695c.328 1.244.264 2.44-.191 3.558-1.135-1.12-1.967-2.352-2.475-3.665-.543-1.404-.87-2.74-.974-3.975.48.157.922.366 1.315.622 1.132.737 1.914 1.902 2.325 3.461zm.207 6.022c.482.368.99.712 1.513 1.028-.771.21-1.565.302-2.369.273a8 8 0 0 1-.373-.022c.458-.394.869-.823 1.228-1.279zm1.347-6.431c-.516-1.957-1.527-3.437-3.002-4.398-.647-.421-1.385-.741-2.194-.95.011-.134.026-.268.043-.4.014-.113.03-.216.046-.313.133-.689.332-1.37.589-2.025.099-.25.206-.499.321-.74l.004-.008c.177-.358.376-.719.61-1.105l.092-.152-.003-.001c.544-.851 1.197-1.627 1.942-2.311l.288.341c.672.796 1.304 1.548 1.878 2.237 1.291 1.549 2.966 3.583 3.612 4.48 1.277 1.771 1.893 3.579 1.83 5.375-.049 1.395-.461 2.755-1.195 3.933-.694 1.116-1.661 2.05-2.8 2.708-.636-.318-1.559-.839-2.539-1.599.79-1.575.952-3.28.479-5.072zm-2.575 5.397c-.725.939-1.587 1.55-2.09 1.856-.081-.029-.163-.06-.243-.093l-.065-.026c-1.49-.616-2.747-1.656-3.635-3.01-.907-1.384-1.356-2.993-1.298-4.653.041-1.19.338-2.327.882-3.379.316-.07.638-.114.96-.131l.084-.002c.162-.003.324-.003.478 0 .227.011.454.035.677.07.073 1.513.445 3.145 1.105 4.852.637 1.644 1.694 3.162 3.144 4.515z"/></svg></span><span className="part-name mono">Firebase</span></a></li>
            </ul>
          </div>
          <div className="bin-group">
            <h3 className="bin-label mono" id="stack-cloud">Cloud <span>06</span></h3>
            <ul className="parts" role="list">
              <li className="part reveal"><a href="https://aws.amazon.com"><span className="part-mark part-wide" aria-hidden="true"><svg width="44" height="28" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"/></svg></span><span className="part-name mono">AWS</span></a></li>
              <li className="part reveal"><a href="https://vercel.com"><span className="part-mark" aria-hidden="true"><svg width="36" height="36" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg></span><span className="part-name mono">Vercel</span></a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* WRITING */}
      <section className="section" id="writing" aria-labelledby="writing-title">
        <header className="section-head reveal">
          <p className="eyebrow mono">04 — Writing</p>
          <h2 id="writing-title">Notes for newer developers</h2>
          <p className="section-note">Short, plain-language explainers on the web stack. Published on Hashnode.</p>
        </header>
        <WritingList posts={writing} />
        <a className="more-link mono" href={HASHNODE_HOME}>All posts on Hashnode ↗</a>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about" aria-labelledby="about-title">
        <header className="section-head reveal">
          <p className="eyebrow mono">05 — About</p>
          <h2 id="about-title">About</h2>
        </header>
        <div className="about-grid reveal">
                  <div className="about-copy">
            <p className="big">I like taking an idea all the way to something people can actually use.</p>
            <p>I’m a fullstack engineer, currently in graduate school, building web and mobile applications with React, TypeScript, Python and Java. I’m an AWS Certified Developer.</p>
            <p>Recent work has been a mix of products and the problems behind them. For <a href="https://www.usedeft.app/" className="ink">Deft</a>, I built an <a href="https://fortunethedev.hashnode.dev/hitt-ai-agent" className="ink">agentic onboarding form</a> that takes a creator’s niche idea and fleshes it out with follow-up questions. A <a href="https://fortunethedev.hashnode.dev/building-notifications" className="ink">notification system</a> I thought would take a weekend turned into queues, retries, caching and device permissions. This summer, as a football fan, I built a <a href="https://golazolive.vercel.app" className="ink">2026 World Cup visualization</a> (<a href="https://github.com/fortune710/world-cup-dashboard" className="ink">source</a>): a data pipeline that became a <a href="https://fortunethedev.hashnode.dev/fifa-wc-docker-setup" className="ink">multi-container setup</a>, a maze-like knockout bracket you can simulate, and a player dashboard on Postgres and FastAPI.</p>
            <p>At Adept I worked across the stack: React and TypeScript interfaces, Java APIs on microservices, and Python agentic workflows using LLMs and RAG. I’ve also led hackathon projects like Sonder and EventScout, including the data pipelines and performance work behind them.</p>
            <p>I care about clean architecture, reusable components, and systems that are fast without giving up how they feel. I also write beginner-friendly explainers on the stack I use every day.</p>
          </div>
          <aside className="spec plate" aria-label="Spec sheet">
            <p className="spec-title mono">Spec sheet</p>
            <dl>
              <div><dt className="mono">Now</dt><dd>In graduate school. Building Trace.</dd></div>
              <div><dt className="mono">Cert</dt><dd>AWS Certified Developer – Associate</dd></div>
              <div><dt className="mono">Languages</dt><dd>TypeScript, Python, Java</dd></div>
              <div><dt className="mono">Frontend</dt><dd>React, Next.js, Tailwind</dd></div>
              <div><dt className="mono">Backend</dt><dd>Node.js, Express, Spring Boot, FastAPI</dd></div>
              <div><dt className="mono">Mobile</dt><dd>React Native</dd></div>
              <div><dt className="mono">Data</dt><dd>PostgreSQL, MySQL, Prisma, Firebase</dd></div>
              <div><dt className="mono">Cloud</dt><dd>AWS, Vercel</dd></div>
            </dl>
            <a className="more-link mono" href="#stack">See the parts bin ↗</a>
          </aside>
        </div>
        <div className="rotation">
          <p className="eyebrow mono">On rotation</p>
          <p className="rotation-note">A few of the artists I keep coming back to.</p>

          <ul className="prints" role="list">
            <li className="print reveal" style={{'--tilt': '-2.2deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/tems.webp" width="480" height="480" alt="Tems" loading="lazy" decoding="async" />
                <figcaption className="mono">Tems</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '1.6deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/asake.webp" width="480" height="480" alt="Asake" loading="lazy" decoding="async" />
                <figcaption className="mono">Asake</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '-1deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/rema.webp" width="480" height="480" alt="Rema" loading="lazy" decoding="async" />
                <figcaption className="mono">Rema</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '2deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/burna-boy.webp" width="480" height="480" alt="Burna Boy" loading="lazy" decoding="async" />
                <figcaption className="mono">Burna Boy</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '-1.8deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/dua-lipa.webp" width="480" height="480" alt="Dua Lipa" loading="lazy" decoding="async" />
                <figcaption className="mono">Dua Lipa</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '1.2deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/acdc.webp" width="480" height="480" alt="AC/DC" loading="lazy" decoding="async" />
                <figcaption className="mono">AC/DC</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '-0.6deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/royal-blood.webp" width="480" height="480" alt="Royal Blood" loading="lazy" decoding="async" />
                <figcaption className="mono">Royal Blood</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '2.2deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/harry-styles.webp" width="480" height="480" alt="Harry Styles" loading="lazy" decoding="async" />
                <figcaption className="mono">Harry Styles</figcaption>
              </figure>
            </li>
            <li className="print reveal" style={{'--tilt': '-1.4deg'} as React.CSSProperties}>
              <figure>
                <span className="print-tape" aria-hidden="true"></span>
                <img src="/assets/artists/bloody-civilian.webp" width="480" height="480" alt="Bloody Civilian" loading="lazy" decoding="async" />
                <figcaption className="mono">Bloody Civilian</figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow mono">06 — Contact</p>
        <h2 id="contact-title" className="contact-title">Got an idea that won’t leave you alone?</h2>
        <p className="lede">I’m always up for talking about products, creators and unconventional ideas.</p>
        <div className="contact-row reveal">
          <a className="btn btn-primary" href="mailto:contact@fortunealebiosu.dev">contact@fortunealebiosu.dev</a>
        </div>
        <ul className="socials mono reveal" role="list">
          <li><a href="https://x.com/alebiosuthedev">X / @alebiosuthedev ↗</a></li>
          <li><a href="https://github.com/fortune710">GitHub ↗</a></li>
          <li><a href="https://linkedin.com/in/fortunealebiosu">LinkedIn ↗</a></li>
          <li><a href="https://instagram.com/fortune_thedev">Instagram ↗</a></li>
        </ul>
      </section>
    </main>

    <footer className="site-foot mono">
      <span className="foot-brand"><svg className="mark-svg" viewBox="0 0 321 454" width="14" height="20" aria-hidden="true" focusable="false"><polygon fill="currentColor" points="5,14 96,165 62,167 62,436 182,436 182,287 184,285 310,286 218,133 308,131 293,14"/></svg> © <span id="year">2026</span> Fortune Alebiosu</span>
      
      <button type="button" className="linklike" data-open-palette>Press <kbd><span className="k-mod">⌘</span>K</kbd> to go anywhere</button>
    </footer>

    {/* Command palette */}
    <dialog className="palette" id="palette" aria-label="Command palette">
      <div className="palette-box">
        <div className="palette-search">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <input id="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list"
                 aria-autocomplete="list" aria-activedescendant="" autoComplete="off" spellCheck="false"
                 placeholder="Search or jump to…" aria-label="Search commands" />
          <kbd className="mono">esc</kbd>
        </div>
        <ul id="palette-list" className="palette-list" role="listbox" aria-label="Results"></ul>
        <p className="palette-empty" id="palette-empty" hidden={true}>No results. Try “trace”, “email” or “theme”.</p>
        <div className="palette-foot mono" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span><span><kbd>esc</kbd> Close</span>
        </div>
      </div>
    </dialog>

    <div className="toast mono" id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
