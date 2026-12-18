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
      <span className="slide-folio__page">{page} / 11</span>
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
      {/* Floating Web Navigation (hidden automatically when Ctrl+P) */}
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

      {/* 11 Widescreen 16:9 Presentation Slides */}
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
                <div className="cover-campus-row">
                  <img
                    src="./assets/org/unesa.png"
                    alt="Universitas Negeri Surabaya"
                    width="2363"
                    height="2363"
                    className="campus-emblem"
                  />
                  <div>
                    <div className="cover-kicker">{t.slide1.kicker}</div>
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                      {t.slide1.campus}
                    </p>
                  </div>
                </div>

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
                  <div className="orbital-ring" aria-hidden="true" />
                  <div className="orbital-ring orbital-ring--inner" aria-hidden="true" />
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

        {/* SLIDE 02: ABOUT & TECHNICAL STACK (Bento Layout with Real Photo & Tool Icons) */}
        <section
          id="slide-2"
          data-slide-num="2"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">02</span>
          <SlideFolio
            section={t.slide2.section}
            context={t.slide2.context}
            page="02"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide2.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide2.sub}</p>
              </div>
            </div>

            <div className="about-bento">
              <aside className="about-profile-card">
                <div className="about-photo-wrap">
                  <img
                    src="./assets/piji4.jpg"
                    alt="Rizki Piji Fathoni portrait"
                    width="1200"
                    height="900"
                    onClick={() =>
                      setPreview({
                        src: "./assets/piji4.jpg",
                        caption: "Rizki Piji Fathoni",
                      })
                    }
                  />
                </div>
                <p className="slide-sub" style={{ color: "var(--color-dark-ink-2)" }}>
                  {t.slide2.bio}
                </p>
                <div className="tools-matrix">
                  {t.slide2.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{
                        background: "var(--color-dark-accent-soft)",
                        color: "var(--color-dark-accent)",
                        borderColor: "transparent",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </aside>

              <div className="about-right">
                <div className="pillar-cards-row">
                  {t.slide2.pillars.map((pillar) => (
                    <article key={pillar.num} className="pillar-tile">
                      <span className="pillar-num">{pillar.num}</span>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.desc}</p>
                    </article>
                  ))}
                </div>

                <div className="tools-icon-grid">
                  {t.slide2.toolIcons.map((tool) => (
                    <div key={tool.name} className="tool-tile">
                      <img src={tool.src} alt="" width="24" height="24" />
                      <span>{tool.name}</span>
                    </div>
                  ))}
                </div>

                <div className="surface-well">
                  <div className="tools-matrix">
                    {t.slide2.extraTools.map((tool) => (
                      <span key={tool} className="tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SlideFoot
            left="Applied ML, BI Automation & Data-to-Web"
            right="Python, SQL, PyTorch, React, Azure"
          />
        </section>

        {/* SLIDE 03: ACADEMIC PROFILE (Purely Academic, Separated from Organization) */}
        <section
          id="slide-3"
          data-slide-num="3"
          className="slide slide--content slide--banner"
        >
          <div className="slide-banner">
            <SlideFolio
              section={t.slide3.section}
              context={t.slide3.context}
              page="03"
            />
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide3.title}</h2>
                <p className="slide-sub">{t.slide3.sub}</p>
              </div>
              <img
                src="./assets/org/unesa.png"
                alt="Logo Universitas Negeri Surabaya"
                width="2363"
                height="2363"
                className="org-logo"
              />
            </div>
          </div>

          <div className="slide-banner__inner">
            <div className="acad-grid">
              <div className="acad-portrait-card">
                <div className="acad-portrait-frame">
                  <img
                    src="./assets/piji2.png"
                    alt="Rizki Piji Fathoni wearing UNESA almamater"
                    width="1500"
                    height="1800"
                  />
                </div>
                <div>
                  <h3>{t.slide3.program}</h3>
                  <p className="slide-sub">{t.slide3.period}</p>
                </div>
                <div className="gpa-banner">
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-dark-ink-2)" }}>
                    {t.slide3.gpaLabel}
                  </span>
                  <span className="gpa-banner__val">{t.slide3.gpaVal}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "var(--space-sm)", minHeight: 0 }}>
                <div className="course-clusters">
                  {t.slide3.clusters.map((c) => (
                    <article key={c.title} className="surface-card" style={{ padding: "var(--space-sm)" }}>
                      <h3 style={{ fontSize: "var(--text-sm)" }}>{c.title}</h3>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--color-ink-2)", lineHeight: 1.45 }}>
                        {c.items}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="surface-card" style={{ padding: "var(--space-sm) var(--space-md)" }}>
                  <h3 style={{ fontSize: "var(--text-sm)" }}>{t.slide3.acadProjectsTitle}</h3>
                  <div className="acad-projects-grid">
                    {t.slide3.acadProjects.map((proj) => (
                      <div key={proj.name} className="surface-well" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "var(--space-2xs)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-xs)" }}>
                          <strong style={{ fontSize: "var(--text-xs)", color: "var(--color-ink)" }}>
                            {proj.name}
                          </strong>
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-chip"
                          >
                            <span>Repo</span>
                            <FiArrowUpRight size={11} aria-hidden="true" />
                          </a>
                        </div>
                        <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", lineHeight: 1.38 }}>
                          {proj.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <SlideFoot
              left="Universitas Negeri Surabaya (FMIPA)"
              right="Bachelor of Data Science"
            />
          </div>
        </section>

        {/* SLIDE 04: ORGANIZATION & LEADERSHIP (Dedicated Slide) */}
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
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide4.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide4.sub}</p>
              </div>
              <img
                src="./assets/org/himasada.png"
                alt="Logo HIMASADA UNESA"
                width="4500"
                height="4500"
                className="org-logo"
              />
            </div>

            <div className="org-layout">
              <div className="surface-card" style={{ justifyContent: "space-between" }}>
                <div>
                  <h3>{t.slide4.role}</h3>
                  <p className="slide-sub">{t.slide4.period}</p>
                </div>

                <div className="stat-row">
                  {t.slide4.highlights.map((h) => (
                    <div key={h.label} className="stat-cell">
                      <div className="stat-cell__val">{h.val}</div>
                      <div className="stat-cell__lbl">{h.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide4.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="himasada-mosaic">
                <figure className="photo-tile photo-tile--contain">
                  <img
                    src={t.slide4.photos.staff.src}
                    alt={t.slide4.photos.staff.caption}
                    width="1279"
                    height="1600"
                    onClick={() => setPreview(t.slide4.photos.staff)}
                  />
                  <figcaption>{t.slide4.photos.staff.caption}</figcaption>
                </figure>

                <div className="photo-col-right">
                  <figure className="photo-tile">
                    <img
                      src={t.slide4.photos.team.src}
                      alt={t.slide4.photos.team.caption}
                      width="4032"
                      height="2268"
                      onClick={() => setPreview(t.slide4.photos.team)}
                    />
                    <figcaption>{t.slide4.photos.team.caption}</figcaption>
                  </figure>

                  <figure className="photo-tile photo-tile--contain">
                    <img
                      src={t.slide4.photos.cert.src}
                      alt={t.slide4.photos.cert.caption}
                      width="1872"
                      height="1324"
                      onClick={() => setPreview(t.slide4.photos.cert)}
                    />
                    <figcaption>{t.slide4.photos.cert.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>

          <SlideFoot
            left="HIMASADA (Himpunan Mahasiswa Sains Data)"
            right="SENOR Division & SADAFEST 2025"
          />
        </section>

        {/* SLIDE 05: WORK EXPERIENCE #1 (DKP JAWA TIMUR + SAMUDERA COMBINED) */}
        <section
          id="slide-5"
          data-slide-num="5"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">05</span>
          <SlideFolio
            section={t.slide5.section}
            context={t.slide5.context}
            page="05"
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
                    <h2 className="slide-title">{t.slide5.title}</h2>
                    <p className="slide-sub">{t.slide5.roleLine}</p>
                  </div>
                </div>

                <p className="slide-sub">{t.slide5.challenge}</p>

                <div className="stat-row">
                  {t.slide5.stats.map((s) => (
                    <div key={s.label} className="stat-cell">
                      <div className="stat-cell__val">{s.val}</div>
                      <div className="stat-cell__lbl">{s.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide5.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="inline-qr">
                  <div className="qr-box">
                    <QrCode
                      value="https://ppid.dkp.jatimprov.go.id/samudera"
                      size={48}
                      label="QR code for SAMUDERA DKP portal"
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="qr-card__title">{t.slide5.qrCaption}</p>
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                      React, Vite, Express, Prisma, Supabase
                    </p>
                  </div>
                  <a
                    href="https://ppid.dkp.jatimprov.go.id/samudera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>{t.slide5.liveLabel}</span>
                    <FiArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/Rizki0907/samudera-dkp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>{t.slide5.repoLabel}</span>
                    <FiArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="photo-stack">
                <figure className="photo-tile">
                  <img
                    src={t.slide5.screen.src}
                    alt={t.slide5.screen.caption}
                    width="1600"
                    height="950"
                    style={{ objectPosition: "top center" }}
                    onClick={() => setPreview(t.slide5.screen)}
                  />
                  <figcaption>{t.slide5.screen.caption}</figcaption>
                </figure>

                <figure className="photo-tile">
                  <img
                    src={t.slide5.photo.src}
                    alt={t.slide5.photo.caption}
                    width="1140"
                    height="637"
                    onClick={() => setPreview(t.slide5.photo)}
                  />
                  <figcaption>{t.slide5.photo.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>

          <SlideFoot
            left="Dinas Kelautan dan Perikanan Provinsi Jawa Timur"
            right="ppid.dkp.jatimprov.go.id/samudera"
          />
        </section>

        {/* SLIDE 06: WORK EXPERIENCE #2 (FREELANCE + TEACHING ASSISTANT WITH NEW PHOTO) */}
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

            <div className="two-col-equal">
              <article className="surface-card" style={{ justifyContent: "space-between" }}>
                <div className="exp-visual-box exp-visual-box--contain">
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
                </div>

                <div>
                  <h3>{t.slide6.freelance.role}</h3>
                  <p className="slide-sub">{t.slide6.freelance.org}</p>
                </div>

                <div className="metric-pair">
                  {t.slide6.freelance.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="metric-box__num">{m.val}</div>
                      <div className="metric-box__lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide6.freelance.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>

              <article className="surface-card" style={{ justifyContent: "space-between" }}>
                <div className="exp-visual-box">
                  <img
                    src={t.slide6.teaching.image}
                    alt={t.slide6.teaching.caption}
                    width="960"
                    height="1280"
                    onClick={() =>
                      setPreview({
                        src: t.slide6.teaching.image,
                        caption: t.slide6.teaching.caption,
                      })
                    }
                  />
                </div>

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
              </article>
            </div>
          </div>

          <SlideFoot
            left="projects.co.id (10.00/10.00) & Fastwork"
            right="Asisten Dosen S1 Sains Data UNESA"
          />
        </section>

        {/* SLIDE 07: COMPETITION HIGHLIGHT #1 (SILVER MEDAL IKMS PERTAMINA PATRA NIAGA) */}
        <section
          id="slide-7"
          data-slide-num="7"
          className="slide slide--content slide--split"
        >
          <div className="split-shell">
            <aside className="anchor-col">
              <SlideFolio
                section={t.slide7.section}
                context={t.slide7.context}
                page="07"
              />

              <div className="slide-body" style={{ justifyContent: "space-between" }}>
                <div>
                  <span className="tag tag--award">{t.slide7.badge}</span>
                  <h2 className="slide-title" style={{ marginTop: "var(--space-xs)" }}>
                    {t.slide7.title}
                  </h2>
                  <div className="title-rule" />
                  <p style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--color-accent)", marginTop: "var(--space-xs)" }}>
                    {t.slide7.systemTitle}
                  </p>
                  <p className="slide-sub">{t.slide7.desc}</p>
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

              <SlideFoot left="PT Pertamina Patra Niaga" right="Bandung National Finals" />
            </aside>

            <div className="content-col">
              <div className="muara-visuals">
                <figure className="photo-tile">
                  <img
                    src={t.slide7.screen.src}
                    alt={t.slide7.screen.caption}
                    width="1600"
                    height="950"
                    style={{ objectPosition: "top center" }}
                    onClick={() => setPreview(t.slide7.screen)}
                  />
                  <figcaption>{t.slide7.screen.caption}</figcaption>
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

        {/* SLIDE 08: COMPETITION HIGHLIGHTS #2 & #3 (JUARA 1 ISFEST & FINALIS GEMASTIK XIX) */}
        <section
          id="slide-8"
          data-slide-num="8"
          className="slide slide--content slide--banner"
        >
          <div className="slide-banner">
            <SlideFolio
              section={t.slide8.section}
              context={t.slide8.context}
              page="08"
            />
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide8.title}</h2>
                <p className="slide-sub">{t.slide8.sub}</p>
              </div>
            </div>
          </div>

          <div className="slide-banner__inner">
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

            <SlideFoot
              left="ISFEST 2026 National Champion (UMN)"
              right="GEMASTIK XIX 2026 National Finalist"
            />
          </div>
        </section>

        {/* SLIDE 09: NATIONAL HONORS LEDGER + 6-PHOTO/CERT PROOF (SSDS UNS, DICE FEST, METC, GEMATIK, JAWARA) */}
        <section
          id="slide-9"
          data-slide-num="9"
          className="slide slide--content slide--split"
        >
          <div className="split-shell">
            <aside className="anchor-col">
              <SlideFolio
                section={t.slide9.section}
                context={t.slide9.context}
                page="09"
              />

              <div className="slide-body" style={{ justifyContent: "space-between" }}>
                <div>
                  <h2 className="slide-title">{t.slide9.title}</h2>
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
                    {t.slide9.honorsRows.map((row) => (
                      <tr key={row.event}>
                        <td>{row.event}</td>
                        <td>{row.project}</td>
                        <td className="num">{row.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="tools-matrix">
                  {t.slide9.quickLinks.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-chip"
                    >
                      <span>{lnk.label}</span>
                      <FiArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <SlideFoot left="8 National Milestones (2026)" right="GPA 3.89 / 4.00" />
            </aside>

            <div className="content-col">
              <div className="finalist-grid-6">
                {t.slide9.gallery.map((item, idx) => (
                  <figure
                    key={item.src}
                    className={
                      idx >= 2 ? "photo-tile photo-tile--contain" : "photo-tile"
                    }
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      width="1400"
                      height="990"
                      onClick={() => setPreview(item)}
                    />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 10: INDUSTRY LICENSES + LAYERED OVERLAPPING COMPETITION CERTS WALL */}
        <section
          id="slide-10"
          data-slide-num="10"
          className="slide slide--content slide--tinted"
        >
          <span className="slide-watermark" aria-hidden="true">10</span>
          <SlideFolio
            section={t.slide10.section}
            context={t.slide10.context}
            page="10"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide10.title}</h2>
                <div className="title-rule" />
                <p className="slide-sub">{t.slide10.sub}</p>
              </div>
            </div>

            <div className="certs-split">
              <div className="cert-grid-4">
                {t.slide10.licenses.map((cert) => (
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

              <div className="cert-wall">
                <h3 style={{ fontSize: "var(--text-sm)", color: "var(--color-dark-ink)" }}>
                  {t.slide10.wallTitle}
                </h3>

                <div className="cert-collage">
                  {t.slide10.wallCerts.map((cert, idx) => (
                    <div
                      key={cert.src}
                      className={`collage-shot collage-shot--${idx + 1}`}
                      onClick={() => setPreview(cert)}
                    >
                      <img
                        src={cert.src}
                        alt={cert.caption}
                        width="1400"
                        height="990"
                      />
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: "var(--text-xs)", color: "var(--color-dark-muted)" }}>
                  {t.slide10.wallCaption}
                </p>
              </div>
            </div>
          </div>

          <SlideFoot
            left="AWS, Microsoft Azure, DKP Jawa Timur & Komdigi DTS"
            right="Click any certificate on web to enlarge"
          />
        </section>

        {/* SLIDE 11: OUTRO (Upgraded Architectural Visuals + Contact + QR) */}
        <section
          id="slide-11"
          data-slide-num="11"
          className="slide slide--dark"
        >
          <span className="slide-watermark" aria-hidden="true">11</span>
          <SlideFolio
            section={t.slide11.section}
            context={t.slide11.context}
            page="11"
          />

          <div className="slide-body">
            <div className="outro-grid">
              <div className="cover-copy">
                <div className="outro-avatar-row">
                  <img
                    src="./assets/piji3.png"
                    alt="Rizki Piji Fathoni"
                    width="800"
                    height="800"
                    className="outro-avatar"
                  />
                  <div>
                    <div className="cover-kicker">{t.slide1.kicker}</div>
                    <p style={{ fontSize: "var(--text-sm)", color: "var(--color-dark-ink-2)" }}>
                      {t.slide1.campus}
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="cover-title" style={{ fontSize: "var(--text-display-s)" }}>
                    {t.slide11.title}
                  </h2>
                  <div className="title-rule" />
                </div>
                <p className="cover-bio">{t.slide11.desc}</p>

                <div className="contact-list">
                  {t.slide11.contacts.map((c) => {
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
                {t.slide11.qrs.map((qr) => (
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
