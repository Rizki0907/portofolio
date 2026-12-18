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
      <span className="slide-folio__page">{page} / 10</span>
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
      {/* Floating Web Navigation & Print Controls (hidden when Ctrl+P) */}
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
              <FiGlobe size={15} aria-hidden="true" />
              <span>{lang === "id" ? "ID / EN" : "EN / ID"}</span>
            </button>

            <button
              type="button"
              className="tool-btn"
              onClick={() =>
                setContentMode((prev) => (prev === "light" ? "dark" : "light"))
              }
              aria-label="Toggle content slide surface"
            >
              {contentMode === "light" ? (
                <FiMoon size={15} aria-hidden="true" />
              ) : (
                <FiSun size={15} aria-hidden="true" />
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
              <FiPrinter size={15} aria-hidden="true" />
              <span>{t.toolbar.printBtn}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 10 Widescreen 16:9 Presentation Slides */}
      <main className="deck-stage">
        {/* SLIDE 1: COVER / INTRODUCTION */}
        <section id="slide-1" data-slide-num="1" className="slide slide--dark">
          <SlideFolio
            section={t.slide1.section}
            context={t.slide1.context}
            page="01"
          />

          <div className="slide-body">
            <div className="cover-grid">
              <div className="cover-copy">
                <div>
                  <h1 className="cover-title">{t.slide1.name}</h1>
                  <p className="cover-role">{t.slide1.role}</p>
                </div>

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
                    onClick={() => scrollToSlide(5)}
                  >
                    <span>{t.slide1.ctaSecondary}</span>
                    <FiArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>

                <div className="cover-pillars">
                  {t.slide1.pillars.map((pillar) => (
                    <div key={pillar.title} className="pillar-item">
                      <h3>{pillar.title}</h3>
                      <p>{pillar.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="cover-tools">
                  {t.slide1.tools.map((tool) => (
                    <span key={tool} className="tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <figure className="cover-portrait">
                <img
                  src="./assets/piji.png"
                  alt="Rizki Piji Fathoni wearing UNESA jacket"
                  width="1719"
                  height="2020"
                  fetchPriority="high"
                />
                <figcaption className="cover-portrait__caption">
                  <span>{t.slide1.portraitRole}</span>
                  <span className="num">{t.slide1.portraitLoc}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <SlideFoot
            left="rizkifathoni09@gmail.com"
            right="github.com/Rizki0907"
          />
        </section>

        {/* SLIDE 2: INTERNSHIP EXPERIENCE (DKP JAWA TIMUR) */}
        <section
          id="slide-2"
          data-slide-num="2"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide2.section}
            context={t.slide2.context}
            page="02"
          />

          <div className="slide-body">
            <div className="intern-grid">
              <div className="panel">
                <div className="org-header">
                  <img
                    src="./assets/org/dkp-jatim.png"
                    alt="Logo DKP Provinsi Jawa Timur"
                    width="500"
                    height="500"
                    className="org-logo"
                  />
                  <div>
                    <h2 className="slide-title">{t.slide2.title}</h2>
                    <p className="slide-sub">{t.slide2.period}</p>
                  </div>
                </div>

                <p className="slide-sub">{t.slide2.orgDesc}</p>

                <div className="milestone-list">
                  {t.slide2.milestones.map((m) => (
                    <div key={m.date}>
                      <div className="milestone-item__date">{m.date}</div>
                      <h3>{m.title}</h3>
                      <p>{m.desc}</p>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide2.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="photo-stack">
                {t.slide2.photos.map((photo) => (
                  <figure key={photo.src} className="figure-frame">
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
            right="SAMUDERA Portal Project"
          />
        </section>

        {/* SLIDE 3: INTERNSHIP PROJECT SPOTLIGHT (SAMUDERA) */}
        <section
          id="slide-3"
          data-slide-num="3"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide3.section}
            context={t.slide3.context}
            page="03"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide3.title}</h2>
                <p className="slide-sub">{t.slide3.sub}</p>
              </div>
              <div className="cover-tools">
                {["React", "Vite", "Express", "Prisma", "Supabase"].map(
                  (tech) => (
                    <span key={tech} className="tag tag--accent">
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="spotlight-grid">
              <figure className="screen-figure">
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
                    <span>{t.slide3.liveLabel}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>

              <div className="panel">
                <div>
                  <h3>{t.slide3.challengeTitle}</h3>
                  <p className="slide-sub">{t.slide3.challengeText}</p>
                </div>

                <div className="stat-row">
                  {t.slide3.stats.map((s) => (
                    <div key={s.label} className="stat-cell">
                      <div className="stat-cell__val">{s.val}</div>
                      <div className="stat-cell__lbl">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="workflow-list">
                  {t.slide3.steps.map((step) => (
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
                      size={56}
                      label="QR code for SAMUDERA DKP portal"
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p className="qr-card__title">{t.slide3.qrCaption}</p>
                    <p className="slide-sub">
                      https://ppid.dkp.jatimprov.go.id/samudera
                    </p>
                  </div>
                  <a
                    href="https://github.com/Rizki0907/samudera-dkp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>{t.slide3.repoLabel}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <SlideFoot
            left="Public Sector Digitalization"
            right="React + Express + Prisma + Supabase"
          />
        </section>

        {/* SLIDE 4: FREELANCE & TEACHING EXPERIENCE */}
        <section
          id="slide-4"
          data-slide-num="4"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide4.section}
            context={t.slide4.context}
            page="04"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide4.title}</h2>
                <p className="slide-sub">{t.slide4.sub}</p>
              </div>
            </div>

            <div className="two-col-equal">
              <article className="panel">
                <div>
                  <h3>{t.slide4.freelance.role}</h3>
                  <p className="slide-sub">{t.slide4.freelance.org}</p>
                </div>

                <div className="metric-pair">
                  {t.slide4.freelance.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="metric-box__num">{m.val}</div>
                      <div className="metric-box__lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide4.freelance.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="cover-tools" style={{ marginTop: "auto" }}>
                  {[
                    "Looker Studio",
                    "Google Sheets",
                    "Power BI",
                    "SQL",
                    "Excel Automation",
                  ].map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>

              <article className="panel">
                <div>
                  <h3>{t.slide4.teaching.role}</h3>
                  <p className="slide-sub">{t.slide4.teaching.org}</p>
                </div>

                <div className="metric-pair metric-pair--three">
                  {t.slide4.teaching.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="metric-box__num">{m.val}</div>
                      <div className="metric-box__lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list">
                  {t.slide4.teaching.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="cover-tools" style={{ marginTop: "auto" }}>
                  {[
                    "Python Fundamentals",
                    "Algorithms",
                    "Code Review",
                    "Lab Facilitation",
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
            left="projects.co.id & Fastwork (5-Star Rating)"
            right="S1 Sains Data Universitas Negeri Surabaya"
          />
        </section>

        {/* SLIDE 5: COMPETITION FLAGSHIPS (MUARA & CHARGEIQ) */}
        <section
          id="slide-5"
          data-slide-num="5"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide5.section}
            context={t.slide5.context}
            page="05"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide5.title}</h2>
                <p className="slide-sub">{t.slide5.sub}</p>
              </div>
            </div>

            <div className="two-col-equal">
              {t.slide5.projects.map((proj) => (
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
                        caption: `${proj.title} — ${proj.badge}`,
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
            left="MUARA (IKMS 2026 Silver Medal)"
            right="ChargeIQ (ISFEST 2026 1st Place)"
          />
        </section>

        {/* SLIDE 6: HONORS & TRACE SPOTLIGHT */}
        <section
          id="slide-6"
          data-slide-num="6"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide6.section}
            context={t.slide6.context}
            page="06"
          />

          <div className="slide-body">
            <div className="honors-grid">
              <article className="flagship-card">
                <div>
                  <div className="flagship-card__title-row">
                    <h2 className="flagship-card__title">
                      {t.slide6.trace.title}
                    </h2>
                    <span className="tag tag--award">{t.slide6.trace.badge}</span>
                  </div>
                </div>

                <img
                  src={t.slide6.trace.image}
                  alt="TRACE biometric dashboard interface"
                  width="1600"
                  height="950"
                  className="flagship-card__media"
                  onClick={() =>
                    setPreview({
                      src: t.slide6.trace.image,
                      caption: t.slide6.trace.title,
                    })
                  }
                />

                <p className="slide-sub">{t.slide6.trace.desc}</p>

                <div className="flagship-card__actions">
                  <a
                    href={t.slide6.trace.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>Live Dashboard</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={t.slide6.trace.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-chip"
                  >
                    <span>GitHub Repo</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <div className="panel">
                <div>
                  <h3>{t.slide6.honorsTitle}</h3>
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
                    {t.slide6.honorsRows.map((row) => (
                      <tr key={row.event}>
                        <td>{row.event}</td>
                        <td>{row.project}</td>
                        <td className="num">{row.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <figure className="figure-frame" style={{ marginTop: "auto" }}>
                  <img
                    src={t.slide6.finalPhoto.src}
                    alt={t.slide6.finalPhoto.caption}
                    width="2500"
                    height="1669"
                    style={{ maxHeight: "155px", objectFit: "cover" }}
                    onClick={() => setPreview(t.slide6.finalPhoto)}
                  />
                  <figcaption>{t.slide6.finalPhoto.caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>

          <SlideFoot
            left="8 National Competition Milestones (2026)"
            right="Academic GPA: 3.89 / 4.00"
          />
        </section>

        {/* SLIDE 7: CERTIFICATIONS & AWARDS */}
        <section
          id="slide-7"
          data-slide-num="7"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide7.section}
            context={t.slide7.context}
            page="07"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide7.title}</h2>
                <p className="slide-sub">{t.slide7.sub}</p>
              </div>
            </div>

            <div className="cert-grid">
              {t.slide7.certs.map((cert) => (
                <article key={cert.title} className="cert-card">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    width="1800"
                    height="1200"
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
              <strong>{t.slide7.extraLabel}</strong>
              {t.slide7.extras.map((ex) => (
                <span key={ex} className="tag">
                  {ex}
                </span>
              ))}
            </div>
          </div>

          <SlideFoot
            left="AWS + Microsoft Azure + Komdigi DTS"
            right="Click any certificate on web to enlarge"
          />
        </section>

        {/* SLIDE 8: ORGANIZATION & EDUCATION */}
        <section
          id="slide-8"
          data-slide-num="8"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide8.section}
            context={t.slide8.context}
            page="08"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide8.title}</h2>
                <p className="slide-sub">{t.slide8.sub}</p>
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

            <div className="org-grid">
              <div className="panel">
                <div>
                  <h3>{t.slide8.edu.program}</h3>
                  <p className="slide-sub">{t.slide8.edu.campus}</p>
                  <p className="slide-sub">{t.slide8.edu.courses}</p>
                </div>

                <hr
                  style={{
                    border: "none",
                    borderTop: "var(--rule-hair) solid var(--color-rule)",
                    margin: "var(--space-xs) 0",
                  }}
                />

                <div>
                  <h3>{t.slide8.org.role}</h3>
                  <p className="slide-sub">{t.slide8.org.period}</p>
                  <ul
                    className="bullet-list"
                    style={{ marginTop: "var(--space-xs)" }}
                  >
                    {t.slide8.org.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <figure className="doc-photo-box">
                <img
                  src={t.slide8.certPhoto.src}
                  alt={t.slide8.certPhoto.caption}
                  width="1872"
                  height="1324"
                  style={{ flex: 1, aspectRatio: "auto" }}
                  onClick={() => setPreview(t.slide8.certPhoto)}
                />
                <figcaption className="doc-photo-box__cap">
                  {t.slide8.certPhoto.caption}
                </figcaption>
              </figure>
            </div>
          </div>

          <SlideFoot
            left="S1 Sains Data FMIPA UNESA"
            right="HIMASADA SENOR & SADAFEST 2025"
          />
        </section>

        {/* SLIDE 9: TECHNICAL SHOWCASE (4 LIVE APPS + EXTRA REPOS) */}
        <section
          id="slide-9"
          data-slide-num="9"
          className="slide slide--content"
        >
          <SlideFolio
            section={t.slide9.section}
            context={t.slide9.context}
            page="09"
          />

          <div className="slide-body">
            <div className="slide-head">
              <div>
                <h2 className="slide-title">{t.slide9.title}</h2>
                <p className="slide-sub">{t.slide9.sub}</p>
              </div>
            </div>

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
          </div>

          <SlideFoot
            left="Semester 4 & 5 Deployed Dashboards"
            right="github.com/Rizki0907"
          />
        </section>

        {/* SLIDE 10: OUTRO / CONTACT & QR CODES */}
        <section
          id="slide-10"
          data-slide-num="10"
          className="slide slide--dark"
        >
          <SlideFolio
            section={t.slide10.section}
            context={t.slide10.context}
            page="10"
          />

          <div className="slide-body">
            <div className="outro-grid">
              <div className="cover-copy">
                <h2 className="cover-title" style={{ fontSize: "var(--text-display-s)" }}>
                  {t.slide10.title}
                </h2>
                <p className="cover-bio">{t.slide10.desc}</p>

                <div className="contact-list">
                  {t.slide10.contacts.map((c) => {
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
                {t.slide10.qrs.map((qr) => (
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
