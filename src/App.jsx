import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  FaBrain,
  FaChartBar,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaLayerGroup,
  FaLinkedin,
  FaPrint,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import { CERT_PILES, COVER_TOOLS, DECK_CONTENT, LEDGER, PORTAL_LINKS, TOOLS } from "./data/deckData";
import QrCode from "./components/QrCode";

const CANVAS_W = 1280;
const TOTAL = 10;

const TOOL_ICONS = { ai: <FaBrain aria-hidden="true" />, fabric: <FaLayerGroup aria-hidden="true" /> };
const PILLAR_ICONS = {
  brain: <FaBrain aria-hidden="true" />,
  chart: <FaChartBar aria-hidden="true" />,
  globe: <FaGlobe aria-hidden="true" />,
};

function Slide({ idx, variant, title, context, footer = "full", children }) {
  return (
    <section className="slide-scaler" id={`slide-${idx + 1}`} data-slide-idx={idx}>
      <div className={`slide slide--${variant}`}>
        {title && (
          <header className="slide__header">
            <h2 className="slide__title">{title}</h2>
            <span className="slide__context">{context}</span>
          </header>
        )}
        {children}
        {footer !== "none" && (
          <footer className={footer === "num" ? "slide__footer slide__footer--num" : "slide__footer"}>
            {footer === "full" && (
              <span className="slide__footer-brand">
                <img className="footer-logo" src="./assets/org/unesa.png" alt="" />
                <span>Rizki Piji Fathoni</span>
              </span>
            )}
            <span className="num">
              {String(idx + 1).padStart(2, "0")} / {TOTAL}
            </span>
          </footer>
        )}
      </div>
    </section>
  );
}

function Photo({ src, cap, w, ar, tilt = 0, pos, onZoom, style }) {
  const h = Math.round(w / ar);
  return (
    <button
      type="button"
      className="polaroid abs"
      style={{ ...pos, transform: `rotate(${tilt}deg)`, ...style }}
      onClick={() => onZoom({ src, caption: cap })}
    >
      <img src={src} alt={cap} width={w} height={h} style={{ width: w, height: h }} />
      <span className="polaroid__cap" style={{ width: w }}>{cap}</span>
    </button>
  );
}

function Shot({ src, cap, w, ar, pos, onZoom }) {
  const h = Math.round(w / ar);
  return (
    <button
      type="button"
      className="browser"
      style={{ width: w, ...pos }}
      onClick={() => onZoom({ src, caption: cap })}
    >
      <span className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={cap} style={{ width: w, height: h, objectFit: "cover", objectPosition: "top center" }} />
    </button>
  );
}

function Stats({ items }) {
  return (
    <div className="stat-row">
      {items.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat__val">{s.val}</span>
          <span className="stat__label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul className="bullets">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

function CertPile({ top, label, note, plus, group, caps, onZoom }) {
  const backSlots = [
    { x: -6, y: -6, r: -5 },
    { x: 130, y: 14, r: 3 },
    { x: 276, y: -8, r: -3 },
    { x: 420, y: 12, r: 4 },
    { x: 566, y: -6, r: -4 },
    { x: 712, y: 14, r: 5 },
    { x: 786, y: -8, r: -6 },
  ];
  const frontX = [0, 245, 490, 735];
  return (
    <>
      <div className="pile-label abs" style={{ top }}>
        <strong>{label}</strong>
        <em>{plus}</em>
        <span>{note}</span>
      </div>
      <div className="pile abs" style={{ top }}>
        {group.back.map((src, i) => (
          <button
            key={src}
            type="button"
            className="cert cert--back"
            style={{ left: backSlots[i].x, top: backSlots[i].y, transform: `rotate(${backSlots[i].r}deg)` }}
            onClick={() => onZoom({ src, caption: label })}
          >
            <img src={src} alt="" width={176} height={124} style={{ width: 176, height: 124 }} />
          </button>
        ))}
        {group.front.map((c, i) => (
          <button
            key={c.key}
            type="button"
            className="cert cert--front"
            style={{ left: frontX[i], top: 44, transform: `rotate(${[-1.5, 1, -0.8, 1.4][i]}deg)` }}
            onClick={() => onZoom({ src: c.src, caption: caps[c.key] })}
          >
            <img src={c.src} alt={caps[c.key]} width={216} height={153} style={{ width: 216, height: 153 }} />
          </button>
        ))}
        {group.front.map((c, i) => (
          <span key={`${c.key}-cap`} className="cert-cap" style={{ left: frontX[i] + 4, top: 214 }}>
            {caps[c.key]}
          </span>
        ))}
      </div>
    </>
  );
}

export function App() {
  const [lang, setLang] = useState("id");
  const [active, setActive] = useState(0);
  const [scale, setScale] = useState(1);
  const [lightbox, setLightbox] = useState(null);
  const canvasRef = useRef(null);
  const c = DECK_CONTENT[lang];

  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(1.25, entry.contentRect.width / CANVAS_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-slide-idx]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.slideIdx));
        });
      },
      { threshold: 0.5 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (idx) => {
    document.getElementById(`slide-${idx + 1}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(idx);
  };

  const toolByName = (name) => TOOLS.find((t) => t.name === name);
  const s1 = c.s1;
  const s2 = c.s2;
  const s3 = c.s3;
  const s4 = c.s4;
  const s5 = c.s5;
  const s6 = c.s6;
  const s7 = c.s7;
  const s8 = c.s8;
  const s9 = c.s9;
  const s10 = c.s10;

  return (
    <>
      <nav className="deck-toolbar no-print" aria-label="Deck">
        <div className="deck-toolbar__inner">
          <div className="deck-toolbar__brand">
            <img className="brand-mark" src="./assets/org/unesa.png" alt="" />
            <span>{c.toolbar.brand}</span>
          </div>
          <div className="deck-toolbar__nav">
            {c.toolbar.slideLabels.map((label, i) => (
              <button
                key={label}
                type="button"
                className="deck-nav-pill"
                aria-current={active === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="deck-toolbar__actions">
            <button type="button" className="tool-btn" onClick={() => setLang((p) => (p === "id" ? "en" : "id"))}>
              {lang === "id" ? "EN" : "ID"}
            </button>
            <button type="button" className="tool-btn tool-btn--primary" onClick={() => window.print()}>
              <FaPrint aria-hidden="true" />
              <span>{c.toolbar.printBtn}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="deck-canvas" ref={canvasRef} style={{ "--s": scale }}>
        {/* 01 Cover */}
        <Slide idx={0} variant="plain" footer="none">
          <div className="cover-band" />
          <div className="cover-disc" />
          <div className="cover-ghost" aria-hidden="true">
            {s1.ghost1}
            <br />
            {s1.ghost2}
          </div>
          <img className="cover-photo" src="./assets/piji.png" alt={s1.name} />

          <div className="cover-top">
            <img src="./assets/org/unesa.png" alt="UNESA" />
            <div>
              <strong>{s1.campus}</strong>
              <span>{s1.campusSub}</span>
            </div>
          </div>

          <div className="cover-copy">
            <span className="chip">{s1.kicker}</span>
            <h1 className="cover-name">{s1.name}</h1>
            <p className="cover-role">{s1.role}</p>
            <p className="lead">{s1.bio}</p>
            <div className="btn-row">
              <a className="btn btn--solid" href="./assets/CV.pdf" download>
                <FaDownload aria-hidden="true" />
                <span>{s1.cta1}</span>
              </a>
              <button type="button" className="btn no-print" onClick={() => go(7)}>
                {s1.cta2}
              </button>
            </div>
          </div>

          <div className="cover-tools">
            <span className="cover-tools__label">{s1.stackLabel}</span>
            <div className="cover-tools__icons">
              {COVER_TOOLS.map((n) => (
                <span key={n} className="icon-dot" title={n}>
                  <img src={toolByName(n).src} alt={n} />
                </span>
              ))}
            </div>
          </div>

          <div className="cover-stats">
            {s1.stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__val">{s.val}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>

          <span className="sticker abs" style={{ left: 682, top: 328, zIndex: 5, transform: "rotate(-6deg)" }}>
            {s1.stickerA}
          </span>
          <span className="sticker sticker--teal abs" style={{ left: 1036, top: 82, zIndex: 5, transform: "rotate(5deg)" }}>
            {s1.stickerB}
          </span>
          <span className="sticker sticker--teal abs" style={{ left: 1052, top: 438, zIndex: 5, transform: "rotate(-4deg)" }}>
            {s1.stickerC}
          </span>
          <span className="sticker abs" style={{ left: 642, top: 486, zIndex: 5, transform: "rotate(4deg)" }}>
            {s1.stickerD}
          </span>
          <div className="cover-pill">
            <strong>{s1.role2}</strong>
            <span>{s1.loc}</span>
          </div>
        </Slide>

        {/* 02 Profile */}
        <Slide idx={1} variant="v1" title={s2.title} context={s2.context}>
          <div className="slide__body">
            <div className="abs arch-back" />
            <div className="abs arch">
              <img src="./assets/piji4.jpg" alt="Rizki Piji Fathoni" />
            </div>
            <div className="abs gpa-stamp" style={{ transform: "rotate(-8deg)" }}>
              <strong>{s2.gpa}</strong>
              <span>{s2.gpaLabel}</span>
            </div>
            <div className="abs s2-program">
              <strong>{s2.program}</strong>
              <span>{s2.period}</span>
            </div>

            <div className="abs s2-mid">
              <p className="lead">{s2.bio}</p>
              {s2.pillars.map((p) => (
                <div key={p.title} className="pillar">
                  <span className="pillar__icon">{PILLAR_ICONS[p.icon]}</span>
                  <div>
                    <div className="pillar__title">{p.title}</div>
                    <p className="pillar__desc">{p.desc}</p>
                  </div>
                </div>
              ))}
              <div className="chip-row">
                {s2.focus.map((f) => (
                  <span key={f} className="chip">{f}</span>
                ))}
              </div>
            </div>

            <div className="abs stack-panel">
              <h3 className="stack-panel__title">{s2.stackTitle}</h3>
              <div className="tool-grid">
                {TOOLS.map((t) => (
                  <div key={t.name} className="tool">
                    <span className="tool__icon">
                      {t.src ? <img src={t.src} alt="" /> : TOOL_ICONS[t.icon]}
                    </span>
                    <span className="tool__name">{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Slide>

        {/* 03 Organization */}
        <Slide idx={2} variant="v2" title={s3.title} context={s3.context}>
          <div className="slide__body">
            <div className="abs s3-dots" />
            <div className="abs s3-ring" />
            <div className="abs s3-text">
              <div className="org-id">
                <img src="./assets/org/himasada.png" alt="HIMASADA" />
                <div>
                  <strong>{s3.role}</strong>
                  <span>{s3.period}</span>
                </div>
              </div>
              <Stats items={s3.stats} />
              <Bullets items={s3.bullets} />
            </div>
            <div className="abs s3-tag">
              <strong>{s3.tag}</strong>
              <span>{s3.tagDate}</span>
            </div>

            <div className="abs" style={{ left: 444, top: 0, width: 740, height: 556 }}>
              <Photo src="./assets/docs/himasada-best-staff.jpg" cap={s3.capStaff} w={250} ar={0.799} tilt={-2} pos={{ left: 6, top: 64 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/himasada-team.jpg" cap={s3.capTeam} w={420} ar={1.778} tilt={1.5} pos={{ left: 298, top: 4 }} onZoom={setLightbox} />
              <Photo src="./assets/certs/cert-sadafest.png" cap={s3.capCert} w={300} ar={1.414} tilt={-1.2} pos={{ left: 398, top: 292 }} onZoom={setLightbox} />
            </div>
          </div>
        </Slide>

        {/* 04 DKP */}
        <Slide idx={3} variant="v3" title={s4.title} context={s4.context}>
          <div className="slide__body">
            <div className="abs s4-text">
              <div className="org-id">
                <img src="./assets/org/dkp-jatim.png" alt="DKP Jatim" />
                <div>
                  <strong>{s4.role}</strong>
                  <span>{s4.period}</span>
                </div>
              </div>
              <p className="lead">{s4.intro}</p>
              <Stats items={s4.stats} />
              <Bullets items={s4.bullets} />
              <div className="s4-links">
                <a className="btn btn--solid" href="https://ppid.dkp.jatimprov.go.id/samudera" target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt aria-hidden="true" />
                  <span>{s4.open}</span>
                </a>
                <span className="qr-frame">
                  <QrCode value="https://ppid.dkp.jatimprov.go.id/samudera" size={56} label="SAMUDERA" />
                </span>
              </div>
            </div>

            <div className="abs" style={{ left: 464, top: 0, width: 720, height: 470 }}>
              <Shot src="./assets/screens/samudera.jpg" cap={s4.capScreen} w={556} ar={1.684} pos={{ position: "absolute", left: 164, top: 0 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/dkp-magang-2.png" cap={s4.capPhoto} w={330} ar={1.79} tilt={-2} pos={{ left: 0, top: 238 }} onZoom={setLightbox} />
            </div>

            <div className="abs flow">
              <span className="flow__label">{s4.flowLabel}</span>
              {s4.flow.map((n) => (
                <span key={n} className="flow__node">{n}</span>
              ))}
            </div>
          </div>
        </Slide>

        {/* 05 Freelance and TA */}
        <Slide idx={4} variant="v1" title={s5.title} context={s5.context}>
          <div className="slide__body">
            <div className="abs s5-divider" />
            <div className="abs s5-col" style={{ left: 0 }}>
              <div className="s5-head">
                <strong>{s5.fl.role}</strong>
                <span>{s5.fl.org}</span>
              </div>
              <Shot src="./assets/docs/freelance-profile.png" cap={s5.fl.cap} w={500} ar={1.78} onZoom={setLightbox} />
              <Stats items={s5.fl.stats} />
              <Bullets items={s5.fl.bullets} />
            </div>
            <div className="abs s5-col" style={{ left: 628 }}>
              <div className="s5-head">
                <strong>{s5.ta.role}</strong>
                <span>{s5.ta.org}</span>
              </div>
              <Shot src="./assets/docs/asdos-class-wide.jpg" cap={s5.ta.cap} w={500} ar={1.78} onZoom={setLightbox} />
              <Stats items={s5.ta.stats} />
              <Bullets items={s5.ta.bullets} />
            </div>
          </div>
        </Slide>

        {/* 06 IKMS */}
        <Slide idx={5} variant="v2" title={s6.title} context={s6.context}>
          <div className="slide__body">
            <div className="abs s6-text">
              <div className="s6-badge">
                <span className="sticker">{s6.badge}</span>
                <span>{s6.badgeSub}</span>
              </div>
              <div>
                <div className="s6-name">{s6.system}</div>
                <div className="s6-sub">{s6.systemSub}</div>
              </div>
              <p className="lead">{s6.desc}</p>
              <div className="s6-notes">
                <div>
                  <strong>{s6.problemTitle}</strong>
                  <p>{s6.problem}</p>
                </div>
                <div>
                  <strong>{s6.solutionTitle}</strong>
                  <p>{s6.solution}</p>
                </div>
              </div>
              <div className="bars">
                <div className="bars__title">{s6.chartTitle}</div>
                <div className="bar">
                  <span>{s6.before}</span>
                  <span className="bar__track">
                    <span className="bar__fill" style={{ width: 300 }} />
                    <span className="bar__val">5.474</span>
                  </span>
                </div>
                <div className="bar">
                  <span>{s6.after}</span>
                  <span className="bar__track">
                    <span className="bar__fill bar__fill--after" style={{ width: 34 }} />
                    <span className="bar__val">624</span>
                  </span>
                </div>
                <div className="bars__saved">{s6.saved}</div>
              </div>
              <div className="btn-row">
                <a className="btn btn--solid" href="https://muara-ikms2026.vercel.app/" target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt aria-hidden="true" />
                  <span>{s6.live}</span>
                </a>
                <a className="btn" href="https://github.com/Rizki0907/MUARA" target="_blank" rel="noreferrer">
                  <FaGithub aria-hidden="true" />
                  <span>{s6.repo}</span>
                </a>
              </div>
            </div>

            <div className="abs" style={{ left: 520, top: 0, width: 664, height: 556 }}>
              <Shot src="./assets/screens/muara.jpg" cap={s6.capScreen} w={560} ar={1.684} pos={{ position: "absolute", left: 104, top: 0 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/ikms-final.jpg" cap={s6.capPhoto} w={330} ar={1.498} tilt={-2.5} pos={{ left: 0, top: 286 }} onZoom={setLightbox} />
              <div className="abs s6-scope" style={{ left: 392, top: 410 }}>
                {s6.scope.map((s) => (
                  <div key={s.label} className="stat">
                    <span className="stat__val">{s.val}</span>
                    <span className="stat__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Slide>

        {/* 07 ISFEST and GEMASTIK */}
        <Slide idx={6} variant="v3" title={s7.title} context={s7.context}>
          <div className="slide__body">
            {s7.items.map((it, i) => {
              const live = it.id === "chargeiq" ? "https://chargeiq-isfest.vercel.app/" : "https://trace-dashboard-phi.vercel.app/";
              const repo = it.id === "chargeiq" ? "https://github.com/Rizki0907/MAKAN-ITU-PENTING---ISFEST-2026" : "https://github.com/Rizki0907/Trace";
              const shot = it.id === "chargeiq" ? "./assets/screens/chargeiq.jpg" : "./assets/screens/trace.jpg";
              return (
                <div key={it.id} className="abs s7-col" style={{ left: i === 0 ? 0 : 616 }}>
                  <div className="s7-title">
                    <strong>{it.name}</strong>
                    <span className={i === 0 ? "sticker" : "sticker sticker--teal"}>{it.badge}</span>
                  </div>
                  <div className="s7-org">{it.org}</div>
                  <Shot src={shot} cap={it.cap} w={568} ar={2.2} onZoom={setLightbox} />
                  <p className="lead">{it.desc}</p>
                  <Stats items={it.stats} />
                  <div className="btn-row">
                    <a className="btn btn--solid" href={live} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>{s7.live}</span>
                    </a>
                    <a className="btn" href={repo} target="_blank" rel="noreferrer">
                      <FaGithub aria-hidden="true" />
                      <span>{s7.repo}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Slide>

        {/* 08 Honors */}
        <Slide idx={7} variant="v1" title={s8.title} context={s8.context}>
          <div className="slide__body">
            <table className="abs ledger">
              <thead>
                <tr>
                  {s8.cols.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEDGER.map((r) => (
                  <tr key={r.event}>
                    <td>{r.event}</td>
                    <td>
                      <strong>{r.project}</strong>
                    </td>
                    <td>
                      <span className={r.tier === "gold" ? "rank rank--gold" : "rank"}>{s8.results[r.key]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="abs s8-portals">
              <strong>{s8.portals}</strong>
              <div className="btn-row">
                {PORTAL_LINKS.map((p) => (
                  <a key={p.label} className="btn" href={p.url} target="_blank" rel="noreferrer">
                    {p.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="abs" style={{ left: 560, top: 0, width: 624, height: 556 }}>
              <Photo src="./assets/docs/ikms-team.jpg" cap={s8.caps.team} w={190} ar={0.75} tilt={-2} pos={{ left: 0, top: 0 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/gematik-trophy.jpg" cap={s8.caps.gematik} w={190} ar={1.333} tilt={1.5} pos={{ left: 4, top: 318 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/ikms-piagam.jpg" cap={s8.caps.piagam} w={190} ar={0.75} tilt={2} pos={{ left: 214, top: 22 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/jawara-award.jpg" cap={s8.caps.jawara} w={176} ar={1} tilt={-1.5} pos={{ left: 220, top: 336 }} onZoom={setLightbox} />
              <Photo src="./assets/docs/gemastik-presentasi.jpg" cap={s8.caps.gemastik} w={190} ar={1.333} tilt={2} pos={{ left: 428, top: 40 }} onZoom={setLightbox} />
              <Photo src="./assets/certs/cert-metc-finalist.png" cap={s8.caps.metc} w={190} ar={1.415} tilt={-2} pos={{ left: 428, top: 262 }} onZoom={setLightbox} />
              <div className="abs s8-big" style={{ left: 432, top: 480 }}>
                <strong>8</strong>
                <span>{s8.big}</span>
              </div>
            </div>
          </div>
        </Slide>

        {/* 09 Certificates */}
        <Slide idx={8} variant="v2" title={s9.title} context={s9.context}>
          <div className="slide__body">
            <CertPile top={0} label={s9.licTitle} plus="+11" note={s9.licNote} group={CERT_PILES.licenses} caps={s9.caps} onZoom={setLightbox} />
            <CertPile top={292} label={s9.conTitle} plus="+7" note={s9.conNote} group={CERT_PILES.contests} caps={s9.caps} onZoom={setLightbox} />
          </div>
        </Slide>

        {/* 10 Outro */}
        <Slide idx={9} variant="v4" footer="num">
          <div className="outro-panel">
            <div className="outro-ghost" aria-hidden="true">{s10.ghost}</div>
            <div className="outro-arch">
              <img className="outro-photo" src="./assets/piji3.png" alt="Rizki Piji Fathoni" />
            </div>
          </div>
          <div className="outro-copy">
            <h2 className="outro-title">{s10.title}</h2>
            <p className="lead">{s10.desc}</p>
            <div className="contact-grid">
              {s10.contacts.map((ct) => {
                const icon =
                  ct.id === "email" ? <FaEnvelope aria-hidden="true" /> :
                  ct.id === "wa" ? <FaWhatsapp aria-hidden="true" /> :
                  ct.id === "li" ? <FaLinkedin aria-hidden="true" /> : <FaGithub aria-hidden="true" />;
                return (
                  <a key={ct.id} className="contact" href={ct.href} target={ct.id === "email" ? undefined : "_blank"} rel="noreferrer">
                    <span className="contact__icon">{icon}</span>
                    <span>
                      <span className="contact__label">{ct.label}</span>
                      <span className="contact__val">{ct.val}</span>
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="qr-row">
              {s10.qrs.map((q) => (
                <a key={q.title} className="qr" href={q.url} target="_blank" rel="noreferrer">
                  <span className="qr-frame">
                    <QrCode value={q.url} size={104} label={q.title} />
                  </span>
                  <span>{q.title}</span>
                </a>
              ))}
            </div>
            <div className="btn-row">
              <a className="btn btn--solid" href="./assets/CV.pdf" download>
                <FaDownload aria-hidden="true" />
                <span>{s10.cv}</span>
              </a>
            </div>
          </div>
        </Slide>
      </main>

      {lightbox && (
        <div className="lightbox no-print" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__bar">
              <span className="lightbox__caption">{lightbox.caption}</span>
              <button type="button" className="tool-btn" onClick={() => setLightbox(null)} aria-label="Close">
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
