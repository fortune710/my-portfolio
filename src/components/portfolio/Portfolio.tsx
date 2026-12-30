'use client';

import type React from 'react';

import type { PortfolioContent } from '@/lib/content/types';
import type { WritingPost } from '@/utils/hashnode';
import { HASHNODE_HOME } from '@/utils/hashnode';

import StackBin from './StackBin';
import WritingList from './WritingList';
import { usePortfolioEffects } from './use-portfolio-effects';

/** Alternating card tilts — mirrors the static project set; not CMS-editable. */
const PROJECT_TILTS = [-1.8, 1.4, -1, 2, 0.8] as const;

function projectTilt(index: number): number {
  return PROJECT_TILTS[index % PROJECT_TILTS.length];
}

export default function Portfolio({
  writing,
  content,
}: {
  writing: WritingPost[];
  content: PortfolioContent;
}) {
  usePortfolioEffects(writing);

  const { site, experience, projects } = content;
  const { hero, now, about, contact, artists } = site;
  const kickerParts = hero.kicker.split(' / ');

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="safe-top" aria-hidden="true"></div>

      <div className="telemetry" aria-label="Site status">
        <span className="tag">
          <b>ET::</b>
          <span id="t-clock">--:--</span>
        </span>
        <span className="tag">
          <b>NOW::</b>
          {site.telemetryNow}
        </span>
        <span className="tag hide-sm">
          <b>VIEWPORT::</b>
          <span id="t-vp">--</span>
        </span>
        <span className="tag hide-sm">
          <b>MOTION::</b>
          <span id="t-motion">--</span>
        </span>
        <span className="tag hide-sm">
          <b>THEME::</b>
          <span id="t-theme">--</span>
        </span>
      </div>

      <header className="site-head">
        <a className="mark" href="#top" aria-label="Fortune Alebiosu, home">
          <svg
            className="mark-svg"
            viewBox="0 0 321 454"
            width="21"
            height="30"
            aria-hidden="true"
            focusable="false"
          >
            <polygon
              fill="currentColor"
              points="5,14 96,165 62,167 62,436 182,436 182,287 184,285 310,286 218,133 308,131 293,14"
            />
          </svg>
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
          <button
            className="k-trigger"
            type="button"
            id="k-open"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M10.5 10.5 14 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="k-label">Search</span>
            <kbd className="k-kbd">
              <span className="k-mod">⌘</span>K
            </kbd>
          </button>
          <button className="icon-btn" type="button" id="theme-toggle" aria-label="Switch to light theme">
            <svg className="i-sun" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
              <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <svg className="i-moon" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
              <path
                d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <p className="status mono">
            <span className="status-dot" aria-hidden="true"></span>
            {hero.status}{' '}
            <span className="sep" aria-hidden="true">
              /
            </span>{' '}
            <span className="status-sub">{hero.statusSub}</span>
          </p>
          <p className="kicker">
            {kickerParts[0]}
            {kickerParts.length > 1 ? (
              <>
                {' '}
                <span aria-hidden="true">/</span> {kickerParts.slice(1).join(' / ')}
              </>
            ) : null}
          </p>
          <h1 id="hero-title">
            {hero.titleWords.map((word, i) => (
              <span key={`${word}-${i}`}>
                {/* Space must sit outside .w — trailing whitespace inside
                    overflow:hidden inline-blocks collapses, joining words. */}
                <span className="w">
                  <span style={{ '--wi': String(i) } as React.CSSProperties}>{word}</span>
                </span>
                {i < hero.titleWords.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>
          <p className="lede" dangerouslySetInnerHTML={{ __html: hero.ledeHtml }} />
          <div className="hero-ctas">
            <a className="btn btn-primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
            <a className="btn" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
            <button className="btn btn-ghost" type="button" data-open-palette>
              or press{' '}
              <kbd>
                <span className="k-mod">⌘</span>K
              </kbd>
            </button>
          </div>

          <span className="hero-guide" aria-hidden="true"></span>

          <a
            className="ticket reveal"
            href="#now"
            aria-label={`Job ticket: ${hero.ticket.title}, currently in press. Jump to the Trace section.`}
          >
            <span className="crop tl" aria-hidden="true"></span>
            <span className="crop tr" aria-hidden="true"></span>
            <span className="crop bl" aria-hidden="true"></span>
            <span className="crop br" aria-hidden="true"></span>
            <span className="ticket-row mono">
              <span>{hero.ticket.jobNumber}</span>
              <span>{hero.ticket.code}</span>
            </span>
            <span className="ticket-title">{hero.ticket.title}</span>
            <span className="ticket-sub">{hero.ticket.subtitle}</span>
            <dl className="ticket-meta mono">
              <div>
                <dt>Client</dt>
                <dd>{hero.ticket.client}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{hero.ticket.status}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>{hero.ticket.where}</dd>
              </div>
            </dl>
            <span className="ticket-perf" aria-hidden="true"></span>
            <span className="ticket-foot mono">
              <span>Press check →</span>
              <span>{hero.ticket.year}</span>
            </span>
            <span
              className="stamp"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: hero.ticket.stampHtml }}
            />
          </a>
        </section>

        <section className="section" id="now" aria-labelledby="now-title">
          <header className="section-head reveal">
            <p className="eyebrow mono">{now.eyebrow}</p>
            <h2 id="now-title">{now.title}</h2>
          </header>
          <div className="feature reveal">
            <figure className="feature-shot plate">
              {now.videoUrl ? (
                <video
                  className="pos-c"
                  src={now.videoUrl}
                  poster={now.image}
                  controls
                  playsInline
                  preload="metadata"
                  width={1200}
                  height={750}
                >
                  <track kind="captions" />
                </video>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="pos-c"
                  src={now.image}
                  width={1200}
                  height={750}
                  alt={now.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <figcaption className="mono">{now.imageCaption}</figcaption>
            </figure>
            <div className="feature-copy">
              <p className="big">{now.headline}</p>
              {now.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <ul className="chips mono" aria-label={`What ${now.title} is`}>
                {now.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href={now.cta.href}>
                {now.cta.label}
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <header className="section-head reveal">
            <p className="eyebrow mono">02 — Work</p>
            <h2 id="work-title">The proof table</h2>
            <p className="section-note">Where I’ve worked and what I’ve shipped.</p>
          </header>

          <div className="subhead reveal" id="experience" tabIndex={-1}>
            <h3>Experience</h3>
            <span className="mono">{experience.length} roles</span>
          </div>
          <ol className="jobs" role="list">
            {experience.map((job) => (
              <li className="job reveal" key={job.id}>
                <p className="job-when mono">{job.when}</p>
                <div className="job-main">
                  <h4 className="job-role">{job.role}</h4>
                  <a className="job-co stretch" href={job.companyUrl}>
                    {job.company} <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="job-desc">{job.description}</p>
              </li>
            ))}
          </ol>

          <div className="subhead reveal" id="projects" tabIndex={-1}>
            <h3>Projects</h3>
            <span className="mono">Shipped, newest first</span>
          </div>
          <ol className="proofs" role="list">
            {projects.map((project, index) =>
              project.isArchive ? (
                <li
                  className="proof proof-more reveal"
                  key={project.id}
                  style={{ '--tilt': `${projectTilt(index)}deg` } as React.CSSProperties}
                >
                  <a href={project.link} className="proof-link">
                    <span className="proof-plate plate type-card tc-more" aria-hidden="true">
                      <span className="tc-word">+&nbsp;more</span>
                      <span className="tc-sub mono">github.com/fortune710</span>
                    </span>
                    <span className="proof-meta mono">
                      <span>{project.number}</span>
                      <span>{project.meta}</span>
                    </span>
                    <span className="proof-head">
                      <span className="proof-title">
                        {project.title} <span aria-hidden="true">↗</span>
                      </span>
                    </span>
                    <span className="proof-desc">{project.description}</span>
                  </a>
                </li>
              ) : (
                <li
                  className="proof reveal"
                  key={project.id}
                  style={{ '--tilt': `${projectTilt(index)}deg` } as React.CSSProperties}
                >
                  <a href={project.link} className="proof-link">
                    <span className="proof-plate plate">
                      {project.videoUrl ? (
                        <video
                          className="pos-c"
                          src={project.videoUrl}
                          poster={project.image}
                          controls
                          playsInline
                          preload="metadata"
                          width={1200}
                          height={750}
                          onClick={(e) => e.preventDefault()}
                        >
                          <track kind="captions" />
                        </video>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="pos-c"
                          src={project.image}
                          width={1200}
                          height={750}
                          alt={project.imageAlt}
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </span>
                    <span className="proof-meta mono">
                      <span>{project.number}</span>
                      <span>{project.meta}</span>
                    </span>
                    <span className="proof-head">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="logo"
                        src={project.logo}
                        width={44}
                        height={44}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="proof-title">
                        {project.title} <span aria-hidden="true">↗</span>
                      </span>
                    </span>
                    <span className="proof-desc">{project.description}</span>
                  </a>
                </li>
              ),
            )}
          </ol>
        </section>

        <StackBin />

        <section className="section" id="writing" aria-labelledby="writing-title">
          <header className="section-head reveal">
            <p className="eyebrow mono">04 — Writing</p>
            <h2 id="writing-title">Notes for newer developers</h2>
            <p className="section-note">
              Short, plain-language explainers on the web stack. Published on Hashnode.
            </p>
          </header>
          <WritingList posts={writing} />
          <a className="more-link mono" href={HASHNODE_HOME}>
            All posts on Hashnode ↗
          </a>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <header className="section-head reveal">
            <p className="eyebrow mono">{about.eyebrow}</p>
            <h2 id="about-title">{about.title}</h2>
          </header>
          <div className="about-grid reveal">
            <div className="about-copy">
              {about.paragraphsHtml.map((html, i) =>
                i === 0 ? (
                  <p key={i} className="big" dangerouslySetInnerHTML={{ __html: html }} />
                ) : (
                  <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
                ),
              )}
            </div>
            <aside className="spec plate" aria-label="Spec sheet">
              <p className="spec-title mono">Spec sheet</p>
              <dl>
                {about.spec.map((row) => (
                  <div key={row.label}>
                    <dt className="mono">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <a className="more-link mono" href="#stack">
                See the parts bin ↗
              </a>
            </aside>
          </div>
          <div className="rotation">
            <p className="eyebrow mono">On rotation</p>
            <p className="rotation-note">A few of the artists I keep coming back to.</p>
            <ul className="prints" role="list">
              {artists.map((artist) => (
                <li
                  className="print reveal"
                  key={artist.id}
                  style={{ '--tilt': `${artist.tilt}deg` } as React.CSSProperties}
                >
                  <figure>
                    <span className="print-tape" aria-hidden="true"></span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artist.image}
                      width={480}
                      height={480}
                      alt={artist.name}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="mono">{artist.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow mono">{contact.eyebrow}</p>
          <h2 id="contact-title" className="contact-title">
            {contact.title}
          </h2>
          <p className="lede">{contact.lede}</p>
          <div className="contact-row reveal">
            <a className="btn btn-primary" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <ul className="socials mono reveal" role="list">
            {contact.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href}>{social.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-foot mono">
        <span className="foot-brand">
          <svg
            className="mark-svg"
            viewBox="0 0 321 454"
            width="14"
            height="20"
            aria-hidden="true"
            focusable="false"
          >
            <polygon
              fill="currentColor"
              points="5,14 96,165 62,167 62,436 182,436 182,287 184,285 310,286 218,133 308,131 293,14"
            />
          </svg>{' '}
          © <span id="year">2026</span> Fortune Alebiosu
        </span>
        <button type="button" className="linklike" data-open-palette>
          Press{' '}
          <kbd>
            <span className="k-mod">⌘</span>K
          </kbd>{' '}
          to go anywhere
        </button>
      </footer>

      <dialog className="palette" id="palette" aria-label="Command palette">
        <div className="palette-box">
          <div className="palette-search">
            <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M10.5 10.5 14 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              id="palette-input"
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-autocomplete="list"
              aria-activedescendant=""
              autoComplete="off"
              spellCheck="false"
              placeholder="Search or jump to…"
              aria-label="Search commands"
            />
            <kbd className="mono">esc</kbd>
          </div>
          <ul id="palette-list" className="palette-list" role="listbox" aria-label="Results"></ul>
          <p className="palette-empty" id="palette-empty" hidden={true}>
            No results. Try “trace”, “email” or “theme”.
          </p>
          <div className="palette-foot mono" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Select
            </span>
            <span>
              <kbd>esc</kbd> Close
            </span>
          </div>
        </div>
      </dialog>

      <div className="toast mono" id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
