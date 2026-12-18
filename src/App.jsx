import { useState, useEffect } from "react";
import {
  FiArrowUpRight,
  FiDownload,
  FiPrinter,
  FiSun,
  FiMoon,
  FiGlobe,
  FiMail,
  FiSmartphone,
  FiLinkedin,
  FiGithub,
  FiX,
} from "react-icons/fi";
import { DECK_CONTENT } from "./data/deckData";
import QrCode from "./components/QrCode";

const CONTACT_ICONS = {
  email: FiMail,
  wa: FiSmartphone,
  li: FiLinkedin,
  gh: FiGithub,
};

function SlideFolio({ section, context, page }) {
  return (
    <header className="slide-folio">
      <div className="slide-folio__left">
        <span className="slide-folio__section">{section}</span>
        <span className="slide-folio__sep" aria-hidden="true" />
        <span>{context}</span>
      </div>
      <span className="slide-folio__page">{page} / 12</span>
    </header>
  );
}

function SlideFoot({ left, right }) {
  return (
    <footer className="slide-foot">
      <span>{left}</span>
      <span>{right}</span>
    </footer>
  );
}

function App() {
  const [lang, setLang] = useState("id");
  const [contentMode, setContentMode] = useState("light");
  const [activeSlide, setActiveSlide] = useState(1);
  const [preview, setPreview] = useState(null);

  const t = DECK_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const slides = Array.from(document.querySelectorAll("[data-slide-num]"));
    if (!slides.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSlide(Number(visible[0].target.getAttribute("data-slide-num")));
        }
      },
      { threshold: [0.35, 0.65] }
    );
    slides.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && preview) {
        setPreview(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const scrollToSlide = (num) => {
    const target = document.getElementById(`slide-${num}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveSlide(num);
    }
  };

  return (
    <div data-deck-mode={contentMode}>
      {/* Floating Web Toolbar (hidden automatically when Ctrl+P) */}
      <nav className="deck-toolbar no-print" aria-label="Slide deck controls">
        <div className="deck-toolbar__inner">
          <div className="deck-toolbar__brand">
            <span>{t.toolbar.brand}</span>
          </div>

          <div className="deck-toolbar__nav">
            {t.toolbar.slideLabels.map((label, idx) => {
              const num = idx + 1;
              return (
                <button
                  key={num}
                  type="button"
                  className="deck-nav-pill"
                  aria-current={activeSlide === num ? "step" : undefined}
                  onClick={() => scrollToSlide(num)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="deck-toolbar__actions">
            <button
              type="button"
              className="tool-btn"
              onClick={() => setLang((prev) => (prev === "id" ? "en" : "id"))}
              aria-label="Switch language"
            >
              <FiGlobe size={14} aria-hidden="true" />
              <span>{lang === "id" ? "ID / EN" : "EN / ID"}</span>
            </button>

            <button
              type="button"
              className="tool-btn"
              onClick={() =>
                setContentMode((prev) => (prev === "light" ? "dark" : "light"))
              }
              aria-label="Toggle slide theme"
            >
              {contentMode === "light" ? (
                <FiMoon size={14} aria-hidden="true" />
              ) : (
                <FiSun size={14} aria-hidden="true" />
              )}
              <span>
                {contentMode === "light"
                  ? t.toolbar.darkContent
                  : t.toolbar.lightContent}
              </span>
            </button>

            <button
              type="button"
              className="tool-btn tool-btn--primary"
              onClick={() => window.print()}
            >
              <FiPrinter size={14} aria-hidden="true" />
              <span>{t.toolbar.printBtn}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 12 Widescreen 16:9 Presentation Slides */}
      <main className="deck-stage">
        {/* SLIDE 01: COVER */}
        <section id="slide-1" data-slide-num="1" className="slide slide--dark">
          <span className="slide-watermark" aria-hidden="true">01</span>
          <SlideFolio
            section={t.slide1.section}
            context={t.slide1.context}
            page="01"
          />

          <div className="slide-body">
            <div className="cover-grid">
              <div className="cover-copy">
                <div className="cover-kicker">{t.slide1.kicker}</div>
                <div>
                  <h1 className="cover-title">{t.slide1.name}</h1>
                  <div className="title-rule" />
                </div>
                <p className="cover-role">{t.slide1.role}</p>
                <p className="cover-bio">{t.slide1.bio}</p>

                <div className="cover-actions">
                  <a
                    href="./assets/CV.pdf"
                    download="CV_Rizki_Piji_Fathoni.pdf"
                    className="btn-primary"
                  >
                    <FiDownload size={16} aria-hidden="true" />
                    <span>{t.slide1.ctaPrimary}</span>
                  </a>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => scrollToSlide(7)}
                  >
                    <span>{t.slide1.ctaSecondary}</span>
                    <FiArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>

                <div className="cover-stats">
                  {t.slide1.stats.map((s) => (
                    <div key={s.label}>
                      <div className="cover-stat__val">{s.val}</div>
                      <div className="cover-stat__lbl">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cover-portrait-stage">
                <div className="cover-portrait-arch">
                  <img
                    src="./assets/piji.png"
                    alt="Rizki Piji Fathoni wearing UNESA jacket"
                    width="1719"
                    height="2020"
                    fetchPriority="high"
                  />
                </div>
                <div className="cover-portrait-bar">
                  <span>{t.slide1.portraitRole}</span>
                  <span className="num">{t.slide1.portraitLoc}</span>
                </div>
              </div>
            </div>
          </div>

          <SlideFoot
            left="rizkifathoni09@gmail.com"
            right="github.com/Rizki0907"
          />
        </section>

        {/* SLIDE 02: ABOUT & CAPABILITIES (Split Dark/Light) */}
        <section
          id="slide-2"
          data-slide-num="2"
          className="slide slide--content slide--split"
        >
          <div className="split-shell">
            <aside className="anchor-col">
              <SlideFolio
                section={t.slide2.section}
                context={t.slide2.context}
                page="02"
              />
              <div className="slide-body" style={{ justifyContent: "center" }}>
                <div>
                  <h2 className="slide-title">{t.slide2.title}</h2>
                  <div className="title-rule" />
                </div>
                <p className="slide-sub">{t.slide2.intro}</p>
              </div>
              <SlideFoot
                left="UNESA S1 Sains Data"
                right="GPA 3.89 / 4.00"
              />
            </aside>

            <div className="content-col">
              <span className="slide-watermark" aria-hidden="true">02</span>
              <div className="slide-body" style={{ justifyContent: "space-between" }}>
                <div className="surface-card">
                  <div className="pillar-stack">
                    {t.slide2.pillars.map((pillar) => (
                      <div key={pillar.num} className="pillar-row">
                        <span className="pillar-num">{pillar.num}</span>
                        <div>
                          <h3>{pillar.title}</h3>
                          <p>{pillar.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="surface-well">
                  <h3 style={{ fontSize: "var(--text-sm)", marginBottom: "var(--space-xs)" }}>
                    {t.slide2.toolsTitle}
                  </h3>
                  <div className="tools-matrix">
                    {t.slide2.tools.map((tool) => (
                      <span key={tool} className="tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <SlideFoot
                left="Applied ML, BI & Web Deployment"
                right="02 / 12"
              />
            </div>
          </div>
        </section>

        {/* SLIDE 03: EDUCATION & HIMASADA (Tinted Grid + Photo Mosaic) */}
        <section
          id="slide-3"
          data-slide-num="3"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">03</span>
          <SlideFolio
            section={t.slide3.section}
            context={t.slide3.context}
            page="03"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide3.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide3.sub}</p>
              </div>
              <div className="org-logos">
                <img
                  src="./assets/org/unesa.png"
                  alt="Logo Universitas Negeri Surabaya"
                  width="2363"
                  height="2363"
                  className="org-logo"
                />
                <img
                  src="./assets/org/himasada.png"
                  alt="Logo HIMASADA UNESA"
                  width="4500"
                  height="4500"
                  className="org-logo"
                />
              </div>
            </div>

            <div className="edu-org-grid">
              <div className="surface-card" style={{ justifyContent: "space-between" }}>
                <div>
                  <h3>{t.slide3.edu.program}</h3>
                  <p className="slide-sub">{t.slide3.edu.campus}</p>
                  <p className="slide-sub" style={{ marginTop: "var(--space-xs)" }}>
                    {t.slide3.edu.courses}
                  </p>
                </div>

                <hr
                  style={{
                    border: "none",
                    borderTop: "var(--rule-hair) solid var(--color-rule)",
                    margin: "var(--space-2xs) 0",
                  }}
                />

                <div>
                  <h3>{t.slide3.org.role}</h3>
                  <p className="slide-sub">{t.slide3.org.period}</p>
                  <ul className="bullet-list" style={{ marginTop: "var(--space-xs)" }}>
                    {t.slide3.org.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="himasada-mosaic">
                <figure className="photo-tile photo-tile--contain">
                  <img
                    src={t.slide3.photos.staff.src}
                    alt={t.slide3.photos.staff.caption}
                    width="1279"
                    height="1600"
                    onClick={() => setPreview(t.slide3.photos.staff)}
                  />
                  <figcaption>{t.slide3.photos.staff.caption}</figcaption>
                </figure>

                <div className="photo-col-right">
                  <figure className="photo-tile">
                    <img
                      src={t.slide3.photos.team.src}
                      alt={t.slide3.photos.team.caption}
                      width="4032"
                      height="2268"
                      onClick={() => setPreview(t.slide3.photos.team)}
                    />
                    <figcaption>{t.slide3.photos.team.caption}</figcaption>
                  </figure>

                  <figure className="photo-tile">
                    <img
                      src={t.slide3.photos.cert.src}
                      alt={t.slide3.photos.cert.caption}
                      width="1872"
                      height="1324"
                      style={{ objectPosition: "center" }}
                      onClick={() => setPreview(t.slide3.photos.cert)}
                    />
                    <figcaption>{t.slide3.photos.cert.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>

          <SlideFoot
            left="S1 Sains Data FMIPA UNESA"
            right="HIMASADA SENOR & SADAFEST 2025"
          />
        </section>

        {/* SLIDE 04: INTERNSHIP EXPERIENCE (DKP JAWA TIMUR) */}
        <section
          id="slide-4"
          data-slide-num="4"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">04</span>
          <SlideFolio
            section={t.slide4.section}
            context={t.slide4.context}
            page="04"
          />

          <div className="slide-body">
            <div className="intern-grid">
              <div className="surface-card" style={{ justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-md)" }}>
                  <img
                    src="./assets/org/dkp-jatim.png"
                    alt="Logo DKP Provinsi Jawa Timur"
                    width="500"
                    height="500"
                    className="org-logo"
                  />
                  <div>
                    <h2 className="slide-title">{t.slide4.title}</h2>
                    <p className="slide-sub">{t.slide4.period}</p>
                  </div>
                </div>

                <p className="slide-sub">{t.slide4.orgDesc}</p>

                <div className="milestone-list">
                  {t.slide4.milestones.map((m) => (
                    <div key={m.date}>
                      <div className="milestone-item__date">{m.date}</div>
                      <h3>{m.title}</h3>
                      <p>{m.desc}</p>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide4.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="photo-stack">
                {t.slide4.photos.map((photo) => (
                  <figure key={photo.src} className="photo-tile">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      width="1135"
                      height="612"
                      onClick={() => setPreview(photo)}
                    />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <SlideFoot
            left="Dinas Kelautan dan Perikanan Provinsi Jawa Timur"
            right="Grade: Sangat Baik"
          />
        </section>

        {/* SLIDE 05: SAMUDERA SPOTLIGHT (Dark Banner Header) */}
        <section
          id="slide-5"
          data-slide-num="5"
          className="slide slide--content slide--banner"
        >
          <div className="slide-banner">
            <SlideFolio
              section={t.slide5.section}
              context={t.slide5.context}
              page="05"
            />
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide5.title}</h2>
                <p className="slide-sub">{t.slide5.sub}</p>
              </div>
              <div className="tools-matrix">
                {["React", "Vite", "Express", "Prisma", "Supabase"].map((tech) => (
                  <span key={tech} className="tag tag--accent">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="slide-banner__inner">
            <div className="spotlight-grid">
              <figure className="screen-frame">
                <img
                  src="./assets/screens/samudera.jpg"
                  alt="SAMUDERA Fisheries Portal Interface"
                  width="1600"
                  height="950"
                  onClick={() =>
                    setPreview({
                      src: "./assets/screens/samudera.jpg",
                      caption: "SAMUDERA — DKP Provinsi Jawa Timur",
                    })
                  }
                />
                <figcaption>
                  <span>ppid.dkp.jatimprov.go.id/samudera</span>
                  <a
                    href="https://ppid.dkp.jatimprov.go.id/samudera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>{t.slide5.liveLabel}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>

              <div className="surface-card" style={{ justifyContent: "space-between" }}>
                <div>
                  <h3>{t.slide5.challengeTitle}</h3>
                  <p className="slide-sub">{t.slide5.challengeText}</p>
                </div>

                <div className="stat-row">
                  {t.slide5.stats.map((s) => (
                    <div key={s.label} className="stat-cell">
                      <div className="stat-cell__val">{s.val}</div>
                      <div className="stat-cell__lbl">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="workflow-list">
                  {t.slide5.steps.map((step) => (
                    <div key={step.num} className="workflow-step">
                      <span className="workflow-step__num">{step.num}</span>
                      <p>{step.text}</p>
                    </div>
                  ))}
                </div>

                <div className="inline-qr">
                  <div className="qr-box">
                    <QrCode
                      value="https://ppid.dkp.jatimprov.go.id/samudera"
                      size={52}
                      label="QR code for SAMUDERA DKP portal"
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="qr-card__title">{t.slide5.qrCaption}</p>
                    <p className="slide-sub">ppid.dkp.jatimprov.go.id/samudera</p>
                  </div>
                  <a
                    href="https://github.com/Rizki0907/samudera-dkp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>{t.slide5.repoLabel}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <SlideFoot
              left="Public Sector Fisheries Digitalization"
              right="React + Express + Prisma + Supabase"
            />
          </div>
        </section>

        {/* SLIDE 06: FREELANCE & TEACHING (Verified Profile Visual) */}
        <section
          id="slide-6"
          data-slide-num="6"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">06</span>
          <SlideFolio
            section={t.slide6.section}
            context={t.slide6.context}
            page="06"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide6.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide6.sub}</p>
              </div>
            </div>

            <div className="freelance-grid">
              <figure className="freelance-shot">
                <img
                  src={t.slide6.freelance.image}
                  alt={t.slide6.freelance.caption}
                  width="1672"
                  height="941"
                  onClick={() =>
                    setPreview({
                      src: t.slide6.freelance.image,
                      caption: t.slide6.freelance.caption,
                    })
                  }
                />
                <figcaption>
                  <div>
                    <h3>{t.slide6.freelance.role}</h3>
                    <p className="slide-sub">{t.slide6.freelance.org}</p>
                  </div>
                  <ul className="bullet-list">
                    {t.slide6.freelance.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </figcaption>
              </figure>

              <article className="surface-card" style={{ justifyContent: "space-between" }}>
                <div>
                  <h3>{t.slide6.teaching.role}</h3>
                  <p className="slide-sub">{t.slide6.teaching.org}</p>
                </div>

                <div className="metric-pair">
                  {t.slide6.teaching.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="metric-box__num">{m.val}</div>
                      <div className="metric-box__lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide6.teaching.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="tools-matrix" style={{ marginTop: "auto" }}>
                  {[
                    "Python Fundamentals",
                    "Algorithms",
                    "Code Review",
                    "Looker Studio P2TL",
                    "Power BI & SQL",
                  ].map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>

          <SlideFoot
            left="projects.co.id (10.00/10.00) & Fastwork"
            right="S1 Sains Data Universitas Negeri Surabaya"
          />
        </section>

        {/* SLIDE 07: CASE STUDY #1 MUARA (Split Dark-Left / Light-Right) */}
        <section
          id="slide-7"
          data-slide-num="7"
          className="slide slide--content slide--split"
        >
          <div className="split-shell">
            <aside className="anchor-col">
              <SlideFolio
                section={t.slide7.section}
                context="IKMS 2026"
                page="07"
              />

              <div className="slide-body" style={{ justifyContent: "space-between" }}>
                <div>
                  <span className="tag tag--award">{t.slide7.badge}</span>
                  <h2 className="slide-title" style={{ marginTop: "var(--space-xs)" }}>
                    {t.slide7.title}
                  </h2>
                  <div className="title-rule" />
                  <p className="slide-sub" style={{ marginTop: "var(--space-xs)" }}>
                    {t.slide7.desc}
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-xs)" }}>
                  <p className="slide-sub">
                    <strong>Challenge:</strong> {t.slide7.challenge}
                  </p>
                  <p className="slide-sub">
                    <strong>Solution:</strong> {t.slide7.solution}
                  </p>
                </div>

                <div className="stat-row">
                  {t.slide7.metrics.map((m) => (
                    <div key={m.label} className="stat-cell">
                      <div className="stat-cell__val">{m.val}</div>
                      <div className="stat-cell__lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="cover-actions">
                  <a
                    href={t.slide7.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>Live Dashboard</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={t.slide7.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>GitHub Repo</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <SlideFoot left="PT Pertamina Patra Niaga" right="Team Lead (4 Members)" />
            </aside>

            <div className="content-col">
              <div className="muara-visuals">
                <figure className="screen-frame">
                  <img
                    src={t.slide7.screen.src}
                    alt={t.slide7.screen.caption}
                    width="1600"
                    height="950"
                    onClick={() => setPreview(t.slide7.screen)}
                  />
                  <figcaption>
                    <span>{t.slide7.screen.caption}</span>
                    <span className="num">muara-ikms2026.vercel.app</span>
                  </figcaption>
                </figure>

                <figure className="photo-tile">
                  <img
                    src={t.slide7.photo.src}
                    alt={t.slide7.photo.caption}
                    width="2500"
                    height="1669"
                    onClick={() => setPreview(t.slide7.photo)}
                  />
                  <figcaption>{t.slide7.photo.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 08: CASE STUDIES #2 & #3 (ChargeIQ & TRACE) */}
        <section
          id="slide-8"
          data-slide-num="8"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">08</span>
          <SlideFolio
            section={t.slide8.section}
            context={t.slide8.context}
            page="08"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide8.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide8.sub}</p>
              </div>
            </div>

            <div className="two-col-equal">
              {t.slide8.projects.map((proj) => (
                <article key={proj.id} className="flagship-card">
                  <div>
                    <div className="flagship-card__title-row">
                      <h3 className="flagship-card__title">{proj.title}</h3>
                      <span className="tag tag--award">{proj.badge}</span>
                    </div>
                    <p className="slide-sub">{proj.org}</p>
                  </div>

                  <img
                    src={proj.image}
                    alt={`${proj.title} dashboard interface`}
                    width="1600"
                    height="950"
                    className="flagship-card__media"
                    onClick={() =>
                      setPreview({
                        src: proj.image,
                        caption: `${proj.title} (${proj.badge})`,
                      })
                    }
                  />

                  <p className="slide-sub">{proj.desc}</p>

                  <div className="flagship-card__metrics">
                    {proj.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="stat-cell__val">{m.val}</div>
                        <div className="stat-cell__lbl">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flagship-card__actions">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-chip"
                    >
                      <span>Live Dashboard</span>
                      <FiArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-chip"
                    >
                      <span>GitHub Repo</span>
                      <FiArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <SlideFoot
            left="ChargeIQ (ISFEST 2026 1st Place)"
            right="TRACE (GEMASTIK XIX National Finalist)"
          />
        </section>

        {/* SLIDE 09: TECHNICAL SHOWCASE (Dark Banner + 2x2 Grid) */}
        <section
          id="slide-9"
          data-slide-num="9"
          className="slide slide--content slide--banner"
        >
          <div className="slide-banner">
            <SlideFolio
              section={t.slide9.section}
              context={t.slide9.context}
              page="09"
            />
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide9.title}</h2>
                <p className="slide-sub">{t.slide9.sub}</p>
              </div>
            </div>
          </div>

          <div className="slide-banner__inner">
            <div className="showcase-grid">
              {t.slide9.cards.map((card) => (
                <article key={card.title} className="mini-project">
                  <img
                    src={card.image}
                    alt={`${card.title} dashboard screenshot`}
                    width="1600"
                    height="950"
                    onClick={() =>
                      setPreview({
                        src: card.image,
                        caption: `${card.title} (${card.badge})`,
                      })
                    }
                  />
                  <div className="mini-project__info">
                    <div className="flagship-card__title-row">
                      <h3>{card.title}</h3>
                      <span className="tag tag--accent">{card.badge}</span>
                    </div>
                    <p>{card.desc}</p>
                    <div className="mini-project__links">
                      <a
                        href={card.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-chip"
                      >
                        <span>Live App</span>
                        <FiArrowUpRight size={12} aria-hidden="true" />
                      </a>
                      <a
                        href={card.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-chip"
                      >
                        <span>GitHub</span>
                        <FiArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="other-projects-bar">
              <strong>{t.slide9.alsoLabel}</strong>
              {t.slide9.others.map((other) => (
                <a
                  key={other.label}
                  href={other.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-chip"
                >
                  <span>{other.label}</span>
                  <FiArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>

            <SlideFoot
              left="Semester 4 & 5 Deployed Systems"
              right="github.com/Rizki0907"
            />
          </div>
        </section>

        {/* SLIDE 10: HONORS & TROPHY DOCUMENTATION (Split Dark/Light) */}
        <section
          id="slide-10"
          data-slide-num="10"
          className="slide slide--content slide--split"
        >
          <div className="split-shell">
            <aside className="anchor-col">
              <SlideFolio
                section={t.slide10.section}
                context="2026 Ledger"
                page="10"
              />

              <div className="slide-body" style={{ justifyContent: "space-between" }}>
                <div>
                  <h2 className="slide-title">{t.slide10.title}</h2>
                  <div className="title-rule" />
                </div>

                <table className="honors-table">
                  <thead>
                    <tr>
                      <th>Competition</th>
                      <th>System</th>
                      <th style={{ textAlign: "right" }}>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.slide10.honorsRows.map((row) => (
                      <tr key={row.event}>
                        <td>{row.event}</td>
                        <td>{row.project}</td>
                        <td className="num">{row.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <SlideFoot left="8 National Milestones" right="GPA 3.89 / 4.00" />
            </aside>

            <div className="content-col">
              <div className="trophy-mosaic">
                {t.slide10.photos.map((photo, idx) => (
                  <figure
                    key={photo.src}
                    className={
                      idx === 2 ? "photo-tile photo-tile--contain" : "photo-tile"
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      width="1280"
                      height="960"
                      onClick={() => setPreview(photo)}
                    />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 11: VERIFIED CERTIFICATIONS (Dark Banner + 3x2 A4 Gallery) */}
        <section
          id="slide-11"
          data-slide-num="11"
          className="slide slide--content slide--banner"
        >
          <div className="slide-banner">
            <SlideFolio
              section={t.slide11.section}
              context={t.slide11.context}
              page="11"
            />
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide11.title}</h2>
                <p className="slide-sub">{t.slide11.sub}</p>
              </div>
            </div>
          </div>

          <div className="slide-banner__inner">
            <div className="cert-grid">
              {t.slide11.certs.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    width="1800"
                    height="1272"
                    className="cert-card__img"
                    onClick={() =>
                      setPreview({ src: cert.src, caption: cert.title })
                    }
                  />
                  <div className="cert-card__meta">
                    <h3>{cert.title}</h3>
                    <p>{cert.issuer}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="cert-strip">
              <strong>{t.slide11.extraLabel}</strong>
              {t.slide11.extras.map((ex) => (
                <span key={ex} className="tag">
                  {ex}
                </span>
              ))}
            </div>

            <SlideFoot
              left="AWS + Microsoft Azure + Komdigi DTS"
              right="Click any certificate on web to inspect"
            />
          </div>
        </section>

        {/* SLIDE 12: OUTRO / CONTACT & QR CODES */}
        <section
          id="slide-12"
          data-slide-num="12"
          className="slide slide--dark"
        >
          <span className="slide-watermark" aria-hidden="true">12</span>
          <SlideFolio
            section={t.slide12.section}
            context={t.slide12.context}
            page="12"
          />

          <div className="slide-body">
            <div className="outro-grid">
              <div className="cover-copy">
                <div>
                  <h2 className="cover-title" style={{ fontSize: "var(--text-display-s)" }}>
                    {t.slide12.title}
                  </h2>
                  <div className="title-rule" />
                </div>
                <p className="cover-bio">{t.slide12.desc}</p>

                <div className="contact-list">
                  {t.slide12.contacts.map((c) => {
                    const Icon = CONTACT_ICONS[c.id];
                    return (
                      <a
                        key={c.id}
                        href={c.href}
                        target={c.id === "email" ? undefined : "_blank"}
                        rel={c.id === "email" ? undefined : "noopener noreferrer"}
                        className="contact-item"
                      >
                        <Icon size={20} aria-hidden="true" />
                        <div className="contact-item__meta">
                          <span className="contact-item__label">{c.label}</span>
                          <span className="contact-item__val">{c.val}</span>
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="cover-actions">
                  <a
                    href="./assets/CV.pdf"
                    download="CV_Rizki_Piji_Fathoni.pdf"
                    className="btn-secondary"
                  >
                    <FiDownload size={16} aria-hidden="true" />
                    <span>{t.slide1.ctaPrimary}</span>
                  </a>
                </div>
              </div>

              <div className="qr-grid">
                {t.slide12.qrs.map((qr) => (
                  <div key={qr.title} className="qr-card">
                    <div className="qr-box">
                      <QrCode
                        value={qr.url}
                        size={96}
                        label={`QR code for ${qr.title}`}
                      />
                    </div>
                    <span className="qr-card__title">{qr.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SlideFoot
            left="Rizki Piji Fathoni (S1 Sains Data UNESA)"
            right="https://rizki0907.github.io/portofolio/"
          />
        </section>
      </main>

      {/* Interactive Lightbox Modal (Web Only) */}
      {preview && (
        <div
          className="lightbox no-print"
          role="dialog"
          aria-modal="true"
          aria-label={preview.caption}
          onClick={() => setPreview(null)}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__head">
              <h3>{preview.caption}</h3>
              <button
                type="button"
                className="tool-btn"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
              >
                <FiX size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <img
              src={preview.src}
              alt={preview.caption}
              className="lightbox__img"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
