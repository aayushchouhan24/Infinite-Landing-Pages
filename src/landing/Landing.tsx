/**
 * Landing page
 *
 * The 3D world (rendered behind, fixed) is the hero; real sections scroll
 * over it. Layout, type and colour all come from deriveDesign(), words from
 * generateCopy(), so every seed is a different, complete page.
 */

import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ExperienceBlueprint } from '../engine/experiences/types';
import type { LandingDesign } from './theme';
import { generateCopy, type Stat } from './copy';
import './landing.css';

gsap.registerPlugin(ScrollTrigger);

const GLYPHS = [
  <circle key="a" cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  <rect key="b" x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  <path key="c" d="M12 4 L20 19 H4 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />,
  <g key="d" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="9" cy="12" r="5" /><circle cx="15" cy="12" r="5" /></g>,
  <path key="e" d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth="1.6" />,
  <g key="f" fill="currentColor"><rect x="4" y="13" width="3.5" height="7" rx="1" /><rect x="10.25" y="8" width="3.5" height="12" rx="1" /><rect x="16.5" y="4" width="3.5" height="16" rx="1" /></g>,
];

function Logo({ name, seedShape }: { name: string; seedShape: number }) {
  const shapes = [
    <circle key="0" cx="12" cy="12" r="9" fill="var(--accent)" />,
    <rect key="1" x="3" y="3" width="18" height="18" rx="5" fill="var(--accent)" />,
    <path key="2" d="M12 2 L22 21 H2 Z" fill="var(--accent)" />,
    <g key="3" fill="var(--accent)"><circle cx="8" cy="12" r="6" /><circle cx="16" cy="12" r="6" opacity=".55" /></g>,
  ];
  return (
    <a className="lp-logo" href="#top" aria-label={`${name} home`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>{shapes[seedShape % shapes.length]}</svg>
      <span>{name}</span>
    </a>
  );
}

const fmt = (s: Stat, v: number) => `${s.prefix}${v.toFixed(s.decimals)}${s.suffix}`;

function Eyebrow({ children, n, d }: { children: React.ReactNode; n?: number; d: LandingDesign }) {
  return (
    <p className={`lp-eyebrow lp-eyebrow--${d.eyebrow}`} data-reveal>
      {d.numbered && n !== undefined && <span className="lp-eyebrow__n">{String(n).padStart(2, '0')}</span>}
      {children}
    </p>
  );
}

export function Landing({ blueprint, design: d }: { blueprint: ExperienceBlueprint; design: LandingDesign }) {
  const copy = useMemo(() => generateCopy(blueprint), [blueprint]);
  const root = useRef<HTMLDivElement>(null);
  const { brand } = blueprint;
  const shape = blueprint.seed.length + brand.name.length;

  // Fonts for this seed.
  useEffect(() => {
    let link = document.getElementById('lp-fonts') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = 'lp-fonts';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = d.fontsHref;
    document.documentElement.style.background = d.vars['--bg']!;
  }, [d]);

  // Giant wordmarks: shrink to fit the width whatever the name and font.
  useEffect(() => {
    const fit = () => {
      root.current?.querySelectorAll<HTMLElement>('.lp-hero__giant, .lp-footer__giant').forEach((el) => {
        el.style.fontSize = '';
        const avail = el.parentElement!.clientWidth;
        if (el.scrollWidth > avail) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * avail * 0.98) / el.scrollWidth}px`;
      });
    };
    fit();
    // the seed's webfont arrives after first paint and changes the width
    document.fonts?.addEventListener('loadingdone', fit);
    window.addEventListener('resize', fit);
    return () => {
      document.fonts?.removeEventListener('loadingdone', fit);
      window.removeEventListener('resize', fit);
    };
  }, [d]);

  // Motion: entrance, scroll reveals, scrubbed hero/marquee, counters.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const onScroll = () => el.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return () => window.removeEventListener('scroll', onScroll);

    const ctx = gsap.context(() => {
      const base = { ease: d.ease, duration: d.duration };
      gsap.from('[data-hero-in]', { ...base, y: 36, opacity: 0, stagger: 0.09, delay: 0.15 });

      gsap.to('.lp-hero__inner', {
        yPercent: -14, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: '.lp-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((node) => {
        gsap.from(node, { ...base, y: 42, opacity: 0, scrollTrigger: { trigger: node, start: 'top 88%' } });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          ...base, y: 48, opacity: 0, stagger: 0.08,
          scrollTrigger: { trigger: group, start: 'top 85%' },
        });
      });

      gsap.utils.toArray<HTMLElement>('.lp-marquee__row').forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i % 2 ? -25 : 0 }, {
          xPercent: i % 2 ? 0 : -25, ease: 'none',
          scrollTrigger: { trigger: '.lp-marquee', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      gsap.from('.lp-mock__bar', {
        scaleY: 0, transformOrigin: 'bottom', stagger: 0.04, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.lp-mock', start: 'top 75%' },
      });

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((node, i) => {
        const stat = copy.stats[i]!;
        const o = { v: 0 };
        node.textContent = fmt(stat, 0);
        gsap.to(o, {
          v: stat.value, duration: 1.8, ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 90%' },
          onUpdate: () => { node.textContent = fmt(stat, o.v); },
        });
      });
    }, el);
    ScrollTrigger.refresh();
    return () => { ctx.revert(); window.removeEventListener('scroll', onScroll); };
  }, [copy, d]);

  let n = 0;
  const next = () => ++n;

  return (
    <div ref={root} className={`lp ${d.isLight ? 'lp--light' : 'lp--dark'}`} style={d.vars as React.CSSProperties} id="top">
      <header className="lp-nav">
        <Logo name={brand.name} seedShape={shape} />
        <nav className="lp-nav__links" aria-label="Main">
          {copy.nav.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
        </nav>
        <a className="lp-btn lp-btn--ghost lp-btn--sm" href="#start">{copy.navCta}</a>
      </header>

      {/* ── Hero: the world shows through ───────────────────────── */}
      <section className={`lp-hero lp-hero--${d.hero}`} aria-label="Intro">
        <div className="lp-hero__inner">
          <p className={`lp-eyebrow lp-eyebrow--${d.eyebrow} lp-hero__eyebrow`} data-hero-in>
            <span className="lp-dot" /> {copy.eyebrow}
          </p>
          {d.hero === 'giant' ? (
            <>
              <div className="lp-hero__top">
                <h1 className="lp-hero__h1" data-hero-in>{copy.headline}</h1>
                <div className="lp-hero__side">
                  <p className="lp-lead" data-hero-in>{copy.sub}</p>
                  <div className="lp-actions" data-hero-in>
                    <a className="lp-btn lp-btn--primary" href="#start">{copy.ctaPrimary}</a>
                    <a className="lp-btn lp-btn--text" href="#product">{copy.ctaSecondary} →</a>
                  </div>
                </div>
              </div>
              <p className="lp-hero__giant" data-hero-in aria-hidden>{brand.name}</p>
            </>
          ) : (
            <>
              <h1 className="lp-hero__h1" data-hero-in>{copy.headline}</h1>
              <p className="lp-lead" data-hero-in>{copy.sub}</p>
              <div className="lp-actions" data-hero-in>
                <a className="lp-btn lp-btn--primary" href="#start">{copy.ctaPrimary}</a>
                <a className="lp-btn lp-btn--ghost" href="#product">{copy.ctaSecondary}</a>
              </div>
            </>
          )}
        </div>
        <div className="lp-hero__meta" data-hero-in>
          {copy.meta.map((m) => <span key={m}>{m}</span>)}
          <span className="lp-hero__scroll">Scroll</span>
        </div>
      </section>

      {/* ── Logos ───────────────────────────────────────────────── */}
      <section className="lp-logos lp-glass" aria-label="Customers" id="customers">
        <div className="lp-wrap">
          <p className="lp-logos__label" data-reveal>Trusted by teams at</p>
          <ul className="lp-logos__list" data-stagger>
            {copy.logos.map((l, i) => <li key={l} className={`lp-wordmark lp-wordmark--${i % 4}`}>{l}</li>)}
          </ul>
        </div>
      </section>

      {/* ── Marquee: scrubbed by scroll ─────────────────────────── */}
      <section className="lp-marquee lp-glass" aria-hidden>
        {[0, 1].map((r) => (
          <div className="lp-marquee__row" key={r}>
            {Array.from({ length: 4 }, (_, i) => copy.marquee.map((m, j) => (
              <span key={`${i}-${j}`} className={(i + j + r) % 2 ? 'is-outline' : ''}>{m}<i>✦</i></span>
            )))}
          </div>
        ))}
      </section>

      {/* ── Features ────────────────────────────────────────────── */}
      <section className={`lp-features lp-features--${d.features} lp-glass`} id="features">
        <div className="lp-wrap">
          <div className="lp-head">
            <Eyebrow n={next()} d={d}>Features</Eyebrow>
            <h2 className="lp-h2" data-reveal>{copy.featuresTitle}</h2>
            <p className="lp-lead lp-head__lead" data-reveal>{copy.featuresIntro}</p>
          </div>
          <ul className="lp-features__list" data-stagger>
            {copy.features.map((f, i) => (
              <li key={f.title} className="lp-feature">
                <div className="lp-feature__top">
                  <svg className="lp-feature__icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden>{GLYPHS[i % GLYPHS.length]}</svg>
                  {d.features === 'rows' ? <span className="lp-feature__n">{String(i + 1).padStart(2, '0')}</span> : <span className="lp-tag">{f.tag}</span>}
                </div>
                <h3 className="lp-h3">{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Interlude: back to the world ────────────────────────── */}
      <section className="lp-interlude" aria-label="Our story" data-world="right">
        <div className="lp-wrap">
          <p className="lp-interlude__text" data-reveal>{copy.interlude}</p>
        </div>
      </section>

      {/* ── Product showcase ────────────────────────────────────── */}
      <section className={`lp-showcase lp-glass ${d.showcaseFlip ? 'is-flipped' : ''}`} id="product">
        <div className="lp-wrap lp-showcase__grid">
          <div className="lp-showcase__copy">
            <Eyebrow n={next()} d={d}>Product</Eyebrow>
            <h2 className="lp-h2" data-reveal>{copy.showcase.title}</h2>
            <p className="lp-lead" data-reveal>{copy.showcase.text}</p>
            <ol className="lp-steps" data-stagger>
              {copy.showcase.steps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
            </ol>
          </div>
          <div className="lp-mock" data-reveal aria-label={`${brand.products[0]!.name} dashboard preview`} role="img">
            <div className="lp-mock__bar-top"><i /><i /><i /><span>{brand.products[0]!.name}</span></div>
            <div className="lp-mock__body">
              <div className="lp-mock__metrics">
                {copy.showcase.metrics.map((m) => (
                  <div key={m.label} className="lp-mock__metric">
                    <span>{m.label}</span><strong>{m.value}</strong><em>{m.delta}</em>
                  </div>
                ))}
              </div>
              <div className="lp-mock__chart">
                {copy.showcase.bars.map((h, i) => <div key={i} className="lp-mock__bar" style={{ height: `${(h * 100).toFixed(1)}%` }} />)}
              </div>
              <div className="lp-mock__rows">
                {copy.showcase.rows.map((r) => (
                  <div key={r.name} className="lp-mock__row">
                    <span className="lp-mock__name">{r.name}</span>
                    <span className={`lp-mock__status is-${r.status.toLowerCase()}`}>{r.status}</span>
                    <span>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <section className={`lp-stats lp-stats--${d.stats} ${d.stats === 'inline' ? 'lp-glass' : ''}`} aria-label="By the numbers">
        <div className="lp-wrap">
          <ul className="lp-stats__list" data-stagger>
            {copy.stats.map((s) => (
              <li key={s.label}>
                <strong data-count>{fmt(s, s.value)}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section className={`lp-quotes lp-quotes--${d.quotes} lp-glass`} aria-label="What customers say">
        <div className="lp-wrap">
          <Eyebrow n={next()} d={d}>Customers</Eyebrow>
          {d.quotes === 'spotlight' ? (
            <figure className="lp-spotlight" data-reveal>
              <blockquote>“{copy.quotes[0]!.quote}”</blockquote>
              <figcaption>
                <span className="lp-avatar">{copy.quotes[0]!.name.split(' ').map((p) => p[0]).join('')}</span>
                <span><strong>{copy.quotes[0]!.name}</strong>{copy.quotes[0]!.role}, {copy.quotes[0]!.company}</span>
              </figcaption>
            </figure>
          ) : (
            <ul className="lp-quotes__list" data-stagger>
              {copy.quotes.map((q) => (
                <li key={q.name}>
                  <blockquote>“{q.quote}”</blockquote>
                  <p className="lp-quote__by">
                    <span className="lp-avatar">{q.name.split(' ').map((p) => p[0]).join('')}</span>
                    <span><strong>{q.name}</strong>{q.role}, {q.company}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────── */}
      {d.pricing && (
        <section className="lp-pricing lp-glass" id="pricing">
          <div className="lp-wrap">
            <div className="lp-head lp-head--center">
              <Eyebrow n={next()} d={d}>Pricing</Eyebrow>
              <h2 className="lp-h2" data-reveal>Simple, honest pricing.</h2>
            </div>
            <ul className="lp-plans" data-stagger>
              {copy.plans.map((p) => (
                <li key={p.name} className={`lp-plan ${p.featured ? 'is-featured' : ''}`}>
                  <div className="lp-plan__head">
                    <h3>{p.name}</h3>
                    {p.featured && <span className="lp-tag lp-tag--solid">Popular</span>}
                  </div>
                  <p className="lp-plan__price">{p.price}</p>
                  <p className="lp-plan__note">{p.note}</p>
                  <ul>{p.perks.map((k) => <li key={k}>{k}</li>)}</ul>
                  <a className={`lp-btn ${p.featured ? 'lp-btn--primary' : 'lp-btn--ghost'}`} href="#start">
                    {p.price === 'Custom' ? 'Talk to sales' : 'Choose ' + p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── CTA: world again ────────────────────────────────────── */}
      <section className="lp-cta" id="start" data-world="right">
        <div className="lp-wrap">
          <h2 className="lp-cta__title" data-reveal>{copy.ctaTitle}</h2>
          <p className="lp-lead" data-reveal>{copy.ctaText}</p>
          <div className="lp-actions" data-reveal>
            <a className="lp-btn lp-btn--primary lp-btn--lg" href="#start">{copy.ctaPrimary}</a>
            <a className="lp-btn lp-btn--ghost lp-btn--lg" href="#top">Talk to us</a>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap lp-footer__grid">
          <div className="lp-footer__brand">
            <Logo name={brand.name} seedShape={shape} />
            <p>{brand.tagline.replace(/\.$/, '')}. Made in {copy.footer.city}.</p>
            <a href={`mailto:${copy.footer.email}`}>{copy.footer.email}</a>
          </div>
          {copy.footer.cols.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>{c.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="lp-wrap lp-footer__base">
          <span>© {copy.footer.year} {brand.name}</span>
          <span>Seed · {blueprint.seed}</span>
        </div>
        <p className="lp-footer__giant" aria-hidden>{brand.name}</p>
      </footer>
    </div>
  );
}
