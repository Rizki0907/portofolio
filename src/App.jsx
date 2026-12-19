import React, { useEffect, useState } from "react";
import {
  FaAward,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaPrint,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiApacheairflow,
  SiFastapi,
  SiLooker,
  SiPytorch,
  SiR,
  SiScikitlearn,
  SiSupabase,
} from "react-icons/si";
import { PiGraphFill } from "react-icons/pi";
import { TbCube } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { DECK_CONTENT } from "./data/deckData";
import QrCode from "./components/QrCode";

const TOOL_ICON_MAP = {
  r: <SiR aria-hidden="true" />,
  azure: <VscAzure aria-hidden="true" />,
  fabric: <TbCube aria-hidden="true" />,
  sklearn: <SiScikitlearn aria-hidden="true" />,
  neo4j: <PiGraphFill aria-hidden="true" />,
  pytorch: <SiPytorch aria-hidden="true" />,
  looker: <SiLooker aria-hidden="true" />,
  fastapi: <SiFastapi aria-hidden="true" />,
  supabase: <SiSupabase aria-hidden="true" />,
  airflow: <SiApacheairflow aria-hidden="true" />,
};

function SlideHeader({ num, title, meta }) {
  return (
    <header className="slide-header">
      <div className="slide-header__left">
        <span className="slide-num">{num}</span>
        <h2 className="slide-title">{title}</h2>
      </div>
      <span className="slide-meta">{meta}</span>
    </header>
  );
}

function SlideFooter({ section, pageNum, totalPages }) {
  return (
    <footer className="slide-footer">
      <span className="slide-footer__brand">
        <img className="footer-logo" src="./assets/org/unesa.png" alt="UNESA emblem" />
        <span>Rizki Piji Fathoni</span>
        <span>/</span>
        <span>{section}</span>
      </span>
      <span className="num">
        {String(pageNum).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
      </span>
    </footer>
  );
}

function ClickablePhoto({ src, caption, frameClass, onZoom }) {
  return (
    <button
      type="button"
      className="media-button photo-card"
      onClick={() => onZoom({ src, caption })}
    >
      <img className={frameClass} src={src} alt={caption} />
      <span className="photo-caption">{caption}</span>
    </button>
  );
}

function GpaGaugeSvg({ val, max }) {
  const ratio = 3.89 / 4.0;
  const r = 24;
  const c = 2 * Math.PI * r;
  const dash = c * ratio;
  return (
    <svg
      className="data-chart gpa-chart-svg"
      viewBox="0 0 64 64"
      role="img"
      aria-label="GPA 3.89 out of 4.00"
    >
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-chart-track)"
        strokeWidth="6"
      />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="6"
        strokeDasharray={`${dash.toFixed(1)} ${(c - dash).toFixed(1)}`}
        strokeLinecap="round"
        transform="rotate(-90 32 32)"
      />
      <text
        x="32"
        y="31"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="var(--color-ink)"
        fontFamily="var(--font-mono)"
      >
        {val}
      </text>
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-muted)"
        fontFamily="var(--font-mono)"
      >
        {max}
      </text>
    </svg>
  );
}

function SamuderaPipelineSvg({ title, nodes }) {
  return (
    <svg
      className="data-chart"
      viewBox="0 0 660 66"
      role="img"
      aria-label={title}
    >
      <text
        x="0"
        y="12"
        fontSize="10"
        fontWeight="700"
        fill="var(--color-accent)"
        fontFamily="var(--font-display)"
      >
        {title}
      </text>
      {nodes.map((node, i) => {
        const x = i * 168;
        const fills = [
          "var(--color-paper-3)",
          "var(--color-accent-soft)",
          "var(--color-cobalt-soft)",
          "var(--color-award-soft)",
        ];
        const strokes = [
          "var(--color-rule)",
          "var(--color-accent)",
          "var(--color-cobalt)",
          "var(--color-award)",
        ];
        return (
          <g key={node}>
            <rect
              x={x}
              y="21"
              width="148"
              height="38"
              rx="7"
              fill={fills[i % 4]}
              stroke={strokes[i % 4]}
              strokeWidth="1.2"
            />
            <text
              x={x + 74}
              y="44"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--color-ink)"
              fontFamily="var(--font-body)"
            >
              {node}
            </text>
            {i < nodes.length - 1 && (
              <g>
                <line
                  x1={x + 150}
                  y1="40"
                  x2={x + 166}
                  y2="40"
                  stroke="var(--color-accent)"
                  strokeWidth="1.8"
                />
                <polygon
                  points={`${x + 166},40 ${x + 160},36 ${x + 160},44`}
                  fill="var(--color-accent)"
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function MuaraImpactChartSvg({ title, beforeLabel, afterLabel, savedBadge }) {
  return (
    <svg
      className="data-chart"
      viewBox="0 0 470 112"
      role="img"
      aria-label={title}
    >
      <text
        x="0"
        y="14"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--color-ink)"
        fontFamily="var(--font-display)"
      >
        {title}
      </text>

      <text x="0" y="38" fontSize="10" fontWeight="600" fill="var(--color-muted)">
        {beforeLabel}
      </text>
      <rect x="108" y="26" width="290" height="16" rx="4" fill="var(--color-chart-track)" />
      <text
        x="404"
        y="38"
        fontSize="10"
        fontWeight="700"
        fill="var(--color-ink)"
        fontFamily="var(--font-mono)"
      >
        5,474
      </text>

      <text x="0" y="64" fontSize="10" fontWeight="700" fill="var(--color-accent)">
        {afterLabel}
      </text>
      <rect x="108" y="52" width="33" height="16" rx="4" fill="var(--color-accent)" />
      <text
        x="148"
        y="64"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--color-accent)"
        fontFamily="var(--font-mono)"
      >
        624 (-88.6%)
      </text>

      <rect x="0" y="80" width="468" height="24" rx="6" fill="var(--color-accent-soft)" />
      <text
        x="234"
        y="96"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--color-accent)"
        fontFamily="var(--font-mono)"
      >
        {savedBadge}
      </text>
    </svg>
  );
}

function TracePrivacyChartSvg({ title, baselineVal, resultVal }) {
  return (
    <svg
      className="data-chart"
      viewBox="0 0 470 58"
      role="img"
      aria-label={title}
    >
      <text
        x="0"
        y="12"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--color-ink)"
        fontFamily="var(--font-display)"
      >
        {title}
      </text>
      <text x="0" y="31" fontSize="9.5" fontWeight="600" fill="var(--color-muted)">
        Baseline
      </text>
      <rect x="74" y="21" width="240" height="12" rx="3" fill="var(--color-chart-track)" />
      <text
        x="320"
        y="31"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--color-muted)"
        fontFamily="var(--font-mono)"
      >
        {baselineVal}
      </text>
      <text x="0" y="50" fontSize="9.5" fontWeight="700" fill="var(--color-accent)">
        TRACE
      </text>
      <rect x="74" y="40" width="6" height="12" rx="2" fill="var(--color-accent)" />
      <text
        x="86"
        y="50"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--color-accent)"
        fontFamily="var(--font-mono)"
      >
        {resultVal} (Non-Invertible)
      </text>
    </svg>
  );
}

function ChargeIqPrecisionSvg({ title }) {
  return (
    <svg
      className="data-chart"
      viewBox="0 0 470 58"
      role="img"
      aria-label={title}
    >
      <text
        x="0"
        y="12"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--color-ink)"
        fontFamily="var(--font-display)"
      >
        {title}
      </text>
      <rect x="0" y="21" width="148" height="28" rx="4" fill="var(--color-accent-soft)" />
      <text x="74" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--color-accent)">
        LightGBM + CatBoost
      </text>
      <rect x="156" y="21" width="148" height="28" rx="4" fill="var(--color-cobalt-soft)" />
      <text x="230" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--color-cobalt)">
        XGBoost Stacking
      </text>
      <rect x="312" y="21" width="156" height="28" rx="4" fill="var(--color-award-soft)" />
      <text x="390" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--color-award)" fontFamily="var(--font-mono)">
        RMSE 0.0680
      </text>
    </svg>
  );
}

export function App() {
  const [lang, setLang] = useState("id");
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const c = DECK_CONTENT[lang];
  const totalSlides = 10;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-slide-idx]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlide(Number(entry.target.dataset.slideIdx));
          }
        });
      },
      { threshold: 0.45 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSlide = (idx) => {
    const el = document.getElementById(`slide-${idx + 1}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSlide(idx);
    }
  };

  return (
    <>
      <nav className="deck-toolbar no-print" aria-label="Deck Navigation">
        <div className="deck-toolbar__inner">
          <div className="deck-toolbar__brand">
            <img className="brand-mark" src="./assets/org/unesa.png" alt="UNESA" />
            <span>{c.toolbar.brand}</span>
          </div>

          <div className="deck-toolbar__nav">
            {c.toolbar.slideLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                className="deck-nav-pill"
                aria-current={activeSlide === idx ? "step" : undefined}
                onClick={() => scrollToSlide(idx)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="deck-toolbar__actions">
            <button
              type="button"
              className="tool-btn"
              onClick={() => setLang((prev) => (prev === "id" ? "en" : "id"))}
            >
              {lang === "id" ? "EN" : "ID"}
            </button>
            <button
              type="button"
              className="tool-btn tool-btn--primary"
              onClick={() => window.print()}
            >
              <FaPrint aria-hidden="true" />
              <span>{c.toolbar.printBtn}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="deck-canvas">
        {/* SLIDE 01 : COVER */}
        <section id="slide-1" data-slide-idx="0" className="slide slide--cover">
          <div className="cover-topbar">
            <div className="campus-id">
              <img className="campus-id__logo" src="./assets/org/unesa.png" alt="Universitas Negeri Surabaya" />
              <div>
                <div className="campus-id__name">{c.slide1.campus}</div>
                <div className="campus-id__sub">{c.slide1.campusSub}</div>
              </div>
            </div>
            <span className="kicker-pill">
              <span className="kicker-dot" />
              <span>{c.slide1.kicker}</span>
            </span>
          </div>

          <div className="cover-grid">
            <div className="cover-copy">
              <h1 className="cover-name">{c.slide1.name}</h1>
              <p className="cover-role">{c.slide1.role}</p>
              <p className="lead-copy">{c.slide1.bio}</p>

              <div className="cover-actions">
                <a className="btn btn-primary" href="./assets/CV.pdf" download>
                  <FaDownload aria-hidden="true" />
                  <span>{c.slide1.ctaPrimary}</span>
                </a>
                <button type="button" className="btn" onClick={() => scrollToSlide(5)}>
                  <FaAward aria-hidden="true" />
                  <span>{c.slide1.ctaSecondary}</span>
                </button>
              </div>
            </div>

            <div className="cover-portrait-stage">
              <div className="cover-ring-outer">
                <img
                  className="cover-portrait-img"
                  src="./assets/piji.png"
                  alt="Rizki Piji Fathoni UNESA Portrait"
                />
              </div>
              <div className="cover-badge-float">
                <span>{c.slide1.portraitRole}</span>
              </div>
              <span className="cover-badge-loc">{c.slide1.portraitLoc}</span>
            </div>
          </div>

          <div className="stat-grid-4">
            {c.slide1.stats.map((st) => (
              <div key={st.label} className={`stat-tile stat-tile--${st.tone}`}>
                <span className="stat-val num">{st.val}</span>
                <span className="stat-label">{st.label}</span>
              </div>
            ))}
          </div>

          <SlideFooter section={c.slide1.section} pageNum={1} totalPages={totalSlides} />
        </section>

        {/* SLIDE 02 : MERGED PROFILE, ACADEMIC & EXPANDED TECH STACK */}
        <section id="slide-2" data-slide-idx="1" className="slide">
          <SlideHeader num="02" title={c.slide2.title} meta={c.slide2.context} />

          <div className="slide-body">
            <div className="profile-merged-grid">
              <aside className="profile-sidebar">
                <div className="profile-photo-wrap">
                  <img
                    className="profile-photo"
                    src="./assets/piji4.jpg"
                    alt="Rizki Piji Fathoni Profile"
                  />
                </div>

                <div className="gpa-chart-box">
                  <GpaGaugeSvg val={c.slide2.gpaVal} max={c.slide2.gpaMax} />
                  <div>
                    <div className="gpa-meta-title">{c.slide2.gpaLabel}</div>
                    <div className="gpa-meta-sub">{c.slide2.gpaSub}</div>
                    <div className="gpa-meta-sub">{c.slide2.period}</div>
                  </div>
                </div>
              </aside>

              <div className="profile-mid-col">
                <p className="lead-copy">{c.slide2.bio}</p>

                <div className="pillar-stack">
                  {c.slide2.pillars.map((p) => (
                    <div key={p.num} className={`pillar-row pillar-row--${p.tone}`}>
                      <span className="pillar-num">{p.num}</span>
                      <div>
                        <div className="pillar-title">{p.title}</div>
                        <p className="pillar-desc">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="stack-panel__head">
                    <span className="stack-panel__title">{c.slide2.courseTitle}</span>
                  </div>
                  <div className="coursework-strip">
                    {c.slide2.clusters.map((cl) => (
                      <div key={cl.title} className="course-mini">
                        <div className="course-mini__title">{cl.title}</div>
                        <div className="course-mini__items">{cl.items}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="stack-panel">
                <div className="stack-panel__head">
                  <span className="stack-panel__title">{c.slide2.stackTitle}</span>
                  <span className="chip chip--cobalt">{c.slide2.stackBadge}</span>
                </div>

                <div className="tools-matrix">
                  {c.slide2.tools.map((tool) => (
                    <div key={tool.name} className="tool-tile">
                      {tool.src ? (
                        <img className="tool-tile__icon" src={tool.src} alt={tool.name} />
                      ) : (
                        <span className={`tool-tile__icon tool-tile__icon--${tool.tone || "teal"}`}>
                          {TOOL_ICON_MAP[tool.iconKey]}
                        </span>
                      )}
                      <span className="tool-tile__name">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide2.section} pageNum={2} totalPages={totalSlides} />
        </section>

        {/* SLIDE 03 : ORGANIZATION & LEADERSHIP (HIMASADA & SADAFEST 2025) */}
        <section id="slide-3" data-slide-idx="2" className="slide">
          <SlideHeader num="03" title={c.slide3.title} meta={c.slide3.context} />

          <div className="slide-body">
            <div className="org-grid">
              <div className="plate-teal org-dossier">
                <div className="org-identity">
                  <img className="org-logo" src="./assets/org/himasada.png" alt="HIMASADA UNESA" />
                  <div>
                    <div className="exp2-role">{c.slide3.role}</div>
                    <div className="exp2-org">{c.slide3.period}</div>
                  </div>
                </div>

                <div className="stat-grid-3">
                  {c.slide3.highlights.map((h) => (
                    <div key={h.label} className={`stat-tile stat-tile--${h.tone}`}>
                      <span className="stat-val">{h.val}</span>
                      <span className="stat-label">{h.label}</span>
                    </div>
                  ))}
                </div>

                <ul className="clean-list">
                  {c.slide3.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <ClickablePhoto
                  src={c.slide3.photos.team.src}
                  caption={c.slide3.photos.team.caption}
                  frameClass="frame-landscape"
                  onZoom={setLightbox}
                />
              </div>

              <div className="org-gallery-grid">
                <ClickablePhoto
                  src={c.slide3.photos.staff.src}
                  caption={c.slide3.photos.staff.caption}
                  frameClass="frame-portrait-45"
                  onZoom={setLightbox}
                />

                <div className="org-gallery-side">
                  <ClickablePhoto
                    src={c.slide3.photos.cert.src}
                    caption={c.slide3.photos.cert.caption}
                    frameClass="frame-contain"
                    onZoom={setLightbox}
                  />
                </div>
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide3.section} pageNum={3} totalPages={totalSlides} />
        </section>

        {/* SLIDE 04 : WORK EXPERIENCE #1 (DKP JAWA TIMUR & SAMUDERA) */}
        <section id="slide-4" data-slide-idx="3" className="slide">
          <SlideHeader num="04" title={c.slide4.title} meta={c.slide4.context} />

          <div className="slide-body">
            <div className="dkp-grid">
              <div className="plate-teal org-dossier">
                <div className="org-identity">
                  <img className="org-logo" src="./assets/org/dkp-jatim.png" alt="DKP Jawa Timur" />
                  <div>
                    <div className="exp2-role">SAMUDERA Portal</div>
                    <div className="exp2-org">{c.slide4.roleLine}</div>
                  </div>
                </div>

                <p className="lead-copy">{c.slide4.challenge}</p>

                <div className="stat-grid-3">
                  {c.slide4.stats.map((st) => (
                    <div key={st.label} className={`stat-tile stat-tile--${st.tone}`}>
                      <span className="stat-val">{st.val}</span>
                      <span className="stat-label">{st.label}</span>
                    </div>
                  ))}
                </div>

                <ClickablePhoto
                  src={c.slide4.photo.src}
                  caption={c.slide4.photo.caption}
                  frameClass="frame-landscape"
                  onZoom={setLightbox}
                />
              </div>

              <div className="dkp-visual-col">
                <div className="pipeline-plate">
                  <SamuderaPipelineSvg
                    title={c.slide4.pipelineTitle}
                    nodes={c.slide4.pipelineNodes}
                  />
                </div>

                <ClickablePhoto
                  src={c.slide4.screen.src}
                  caption={c.slide4.screen.caption}
                  frameClass="frame-dkp-screen"
                  onZoom={setLightbox}
                />

                <div className="dkp-bottom-strip">
                  <ul className="clean-list">
                    {c.slide4.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="qr-inline-bar">
                    <div className="links-stack">
                      <a
                        className="btn-link-compact"
                        href="https://ppid.dkp.jatimprov.go.id/samudera"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                        <span>{c.slide4.liveLabel}</span>
                      </a>
                      <a
                        className="btn-link-compact"
                        href="https://github.com/Rizki0907/samudera-dkp"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>{c.slide4.repoLabel}</span>
                      </a>
                    </div>
                    <div className="qr-frame">
                      <QrCode
                        value="https://ppid.dkp.jatimprov.go.id/samudera"
                        size={52}
                        label={c.slide4.qrCaption}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide4.section} pageNum={4} totalPages={totalSlides} />
        </section>

        {/* SLIDE 05 : WORK EXPERIENCE #2 (FREELANCE & ASISTEN DOSEN) */}
        <section id="slide-5" data-slide-idx="4" className="slide">
          <SlideHeader num="05" title={c.slide5.title} meta={c.slide5.context} />

          <div className="slide-body">
            <div className="exp2-grid">
              <article className="exp2-panel exp2-panel--freelance">
                <div className="exp2-head">
                  <h3 className="exp2-role">{c.slide5.freelance.role}</h3>
                  <span className="exp2-org">{c.slide5.freelance.org}</span>
                </div>

                <ClickablePhoto
                  src={c.slide5.freelance.image}
                  caption={c.slide5.freelance.caption}
                  frameClass="frame-landscape"
                  onZoom={setLightbox}
                />

                <div className="stat-grid-3">
                  {c.slide5.freelance.metrics.map((m) => (
                    <div key={m.label} className={`stat-tile stat-tile--${m.tone}`}>
                      <span className="stat-val num">{m.val}</span>
                      <span className="stat-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                <ul className="clean-list">
                  {c.slide5.freelance.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>

              <article className="exp2-panel exp2-panel--asdos">
                <div className="exp2-head">
                  <h3 className="exp2-role">{c.slide5.teaching.role}</h3>
                  <span className="exp2-org">{c.slide5.teaching.org}</span>
                </div>

                <div className="asdos-split">
                  <div className="asdos-meta-col">
                    <div className="stat-grid-3">
                      {c.slide5.teaching.metrics.map((m) => (
                        <div key={m.label} className={`stat-tile stat-tile--${m.tone}`}>
                          <span className="stat-val num">{m.val}</span>
                          <span className="stat-label">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="clean-list">
                      {c.slide5.teaching.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <ClickablePhoto
                    src={c.slide5.teaching.image}
                    caption={c.slide5.teaching.caption}
                    frameClass="frame-portrait-34"
                    onZoom={setLightbox}
                  />
                </div>
              </article>
            </div>
          </div>

          <SlideFooter section={c.slide5.section} pageNum={5} totalPages={totalSlides} />
        </section>

        {/* SLIDE 06 : COMPETITION HIGHLIGHT #1 (IKMS 2026 PERTAMINA PATRA NIAGA - MUARA) */}
        <section id="slide-6" data-slide-idx="5" className="slide">
          <SlideHeader num="06" title={c.slide6.title} meta={c.slide6.context} />

          <div className="slide-body">
            <div className="ikms-grid">
              <div className="ikms-info">
                <div>
                  <span className="chip chip--award">{c.slide6.badge}</span>
                  <h3 className="exp2-role">{c.slide6.systemTitle}</h3>
                </div>

                <p className="lead-copy">{c.slide6.desc}</p>

                <div className="case-pair">
                  <div className="case-note">
                    <div className="case-note__tag case-note__tag--amber">{c.slide6.challengeLabel}</div>
                    <p className="lead-copy">{c.slide6.challenge}</p>
                  </div>
                  <div className="case-note">
                    <div className="case-note__tag">{c.slide6.solutionLabel}</div>
                    <p className="lead-copy">{c.slide6.solution}</p>
                  </div>
                </div>

                <div className="chart-strip">
                  <MuaraImpactChartSvg
                    title={c.slide6.chartTitle}
                    beforeLabel={c.slide6.chartBeforeLabel}
                    afterLabel={c.slide6.chartAfterLabel}
                    savedBadge={c.slide6.chartSavedBadge}
                  />
                </div>

                <div className="cover-actions">
                  <a className="btn-link-compact" href={c.slide6.liveUrl} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>MUARA Dashboard</span>
                  </a>
                  <a className="btn-link-compact" href={c.slide6.repoUrl} target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>

              <div className="ikms-visual-col">
                <ClickablePhoto
                  src={c.slide6.screen.src}
                  caption={c.slide6.screen.caption}
                  frameClass="frame-ikms-screen"
                  onZoom={setLightbox}
                />
                <div className="ikms-stage-pair">
                  <ClickablePhoto
                    src={c.slide6.photo.src}
                    caption={c.slide6.photo.caption}
                    frameClass="frame-landscape-32"
                    onZoom={setLightbox}
                  />
                  <div className="plate-teal ikms-scope-box">
                    <div className="exp2-role">{c.slide6.scopeTitle}</div>
                    <p className="lead-copy">{c.slide6.scopeText}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide6.section} pageNum={6} totalPages={totalSlides} />
        </section>

        {/* SLIDE 07 : COMPETITION HIGHLIGHTS #2 & #3 (CHARGEIQ & TRACE) */}
        <section id="slide-7" data-slide-idx="6" className="slide">
          <SlideHeader num="07" title={c.slide7.title} meta={c.slide7.context} />

          <div className="slide-body">
            <div className="comp-duo-grid">
              {c.slide7.projects.map((proj) => (
                <article
                  key={proj.id}
                  className={`comp-card comp-card--${proj.id}`}
                >
                  <div>
                    <span className={`chip chip--${proj.id === "chargeiq" ? "award" : "teal"}`}>
                      {proj.badge}
                    </span>
                    <div className="exp2-head">
                      <h3 className="exp2-role">{proj.title}</h3>
                      <span className="exp2-org">{proj.org}</span>
                    </div>
                  </div>

                  <ClickablePhoto
                    src={proj.image}
                    caption={`${proj.title} Dashboard`}
                    frameClass="frame-comp-screen"
                    onZoom={setLightbox}
                  />

                  <p className="lead-copy">{proj.desc}</p>

                  <div className="chart-strip">
                    {proj.traceBaseline ? (
                      <TracePrivacyChartSvg
                        title={proj.chartTitle}
                        baselineVal={proj.traceBaseline}
                        resultVal={proj.traceResult}
                      />
                    ) : (
                      <ChargeIqPrecisionSvg title={proj.chartTitle} />
                    )}
                  </div>

                  <div className="stat-grid-3">
                    {proj.metrics.map((m) => (
                      <div key={m.label} className={`stat-tile stat-tile--${m.tone}`}>
                        <span className="stat-val num">{m.val}</span>
                        <span className="stat-label">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="cover-actions">
                    <a className="btn-link-compact" href={proj.liveUrl} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>Live App</span>
                    </a>
                    <a className="btn-link-compact" href={proj.repoUrl} target="_blank" rel="noreferrer">
                      <FaGithub aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <SlideFooter section={c.slide7.section} pageNum={7} totalPages={totalSlides} />
        </section>

        {/* SLIDE 08 : HONORS LEDGER & 6 PROOF TILES */}
        <section id="slide-8" data-slide-idx="7" className="slide">
          <SlideHeader num="08" title={c.slide8.title} meta={c.slide8.context} />

          <div className="slide-body">
            <div className="honors-layout">
              <div className="honors-top">
                <div className="ledger-table-wrap">
                  <table className="ledger-table">
                    <thead>
                      <tr>
                        <th>{c.slide8.colEvent}</th>
                        <th>{c.slide8.colProject}</th>
                        <th>{c.slide8.colResult}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.slide8.honorsRows.map((r) => (
                        <tr key={r.event}>
                          <td>{r.event}</td>
                          <td>
                            <strong>{r.project}</strong>
                          </td>
                          <td>
                            <span className={`ledger-rank-pill ledger-rank-pill--${r.tier}`}>
                              {r.result}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <aside className="honors-links-panel">
                  <div>
                    <h3 className="exp2-role">{c.slide8.linksHeading}</h3>
                    <p className="exp2-org">{c.slide8.linksSub}</p>
                  </div>
                  <div className="links-stack">
                    {c.slide8.quickLinks.map((lk) => (
                      <a
                        key={lk.label}
                        className="btn-link-compact"
                        href={lk.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                        <span>{lk.label}</span>
                      </a>
                    ))}
                  </div>
                </aside>
              </div>

              <div className="proof-grid-6">
                {c.slide8.gallery.map((g) => (
                  <ClickablePhoto
                    key={g.caption}
                    src={g.src}
                    caption={g.caption}
                    frameClass="frame-contain-mat"
                    onZoom={setLightbox}
                  />
                ))}
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide8.section} pageNum={8} totalPages={totalSlides} />
        </section>

        {/* SLIDE 09 : LICENSES & LAYERED CERTIFICATE WALL */}
        <section id="slide-9" data-slide-idx="8" className="slide">
          <SlideHeader num="09" title={c.slide9.title} meta={c.slide9.context} />

          <div className="slide-body">
            <div className="certs-layout">
              <div className="licenses-grid-4">
                {c.slide9.licenses.map((lic) => (
                  <ClickablePhoto
                    key={lic.title}
                    src={lic.src}
                    caption={`${lic.title} - ${lic.issuer}`}
                    frameClass="frame-contain"
                    onZoom={setLightbox}
                  />
                ))}
              </div>

              <div className="cert-wall">
                <div className="cert-wall__head">
                  <span className="exp2-role">{c.slide9.wallTitle}</span>
                  <span className="exp2-org">{c.slide9.wallCaption}</span>
                </div>

                <div className="cert-fan">
                  {c.slide9.wallCerts.map((cert, idx) => (
                    <button
                      key={cert.caption}
                      type="button"
                      className={`cert-fan-card cert-fan-card--${idx + 1}`}
                      onClick={() => setLightbox(cert)}
                    >
                      <img src={cert.src} alt={cert.caption} />
                      <span className="cert-fan-label">{cert.caption}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <SlideFooter section={c.slide9.section} pageNum={9} totalPages={totalSlides} />
        </section>

        {/* SLIDE 10 : OUTRO & CONTACT (UPDATED piji3.png SHOWCASE) */}
        <section id="slide-10" data-slide-idx="9" className="slide slide--cover">
          <SlideHeader num="10" title={c.slide10.title} meta={c.slide10.context} />

          <div className="outro-grid">
            <div className="outro-portrait-card">
              <div className="outro-halo">
                <img
                  className="outro-piji-img"
                  src="./assets/piji5.png"
                  alt="Rizki Piji Fathoni"
                />
              </div>
            </div>

            <div className="outro-copy">
              <p className="lead-copy">{c.slide10.desc}</p>

              <div className="contact-grid">
                {c.slide10.contacts.map((ct) => {
                  const icon =
                    ct.id === "email" ? (
                      <FaEnvelope aria-hidden="true" />
                    ) : ct.id === "wa" ? (
                      <FaWhatsapp aria-hidden="true" />
                    ) : ct.id === "li" ? (
                      <FaLinkedin aria-hidden="true" />
                    ) : (
                      <FaGithub aria-hidden="true" />
                    );
                  return (
                    <a
                      key={ct.id}
                      className="contact-card"
                      href={ct.href}
                      target={ct.id === "email" ? undefined : "_blank"}
                      rel={ct.id === "email" ? undefined : "noreferrer"}
                    >
                      <span className="contact-card__label">
                        {icon}
                        <span>{ct.label}</span>
                      </span>
                      <span className="contact-card__val">{ct.val}</span>
                    </a>
                  );
                })}
              </div>

              <div className="cover-actions">
                <a className="btn" href="./assets/CV.pdf" download>
                  <FaDownload aria-hidden="true" />
                  <span>{c.slide10.ctaPrimary}</span>
                </a>
              </div>
            </div>

            <div className="qr-grid-4">
              {c.slide10.qrs.map((q) => (
                <a
                  key={q.title}
                  className="qr-card"
                  href={q.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <QrCode value={q.url} size={92} label={q.title} />
                  <span className="qr-card__title">{q.title}</span>
                </a>
              ))}
            </div>
          </div>

          <SlideFooter section={c.slide10.section} pageNum={10} totalPages={totalSlides} />
        </section>
      </main>

      {lightbox && (
        <div
          className="lightbox no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__bar">
              <span className="lightbox__caption">{lightbox.caption}</span>
              <button
                type="button"
                className="tool-btn"
                onClick={() => setLightbox(null)}
                aria-label="Close"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            <img className="lightbox__img" src={lightbox.src} alt={lightbox.caption} />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
