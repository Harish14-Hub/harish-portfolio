"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { skillLogos } from "./skill-logos";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent
} from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Copy,
  Database,
  Download,
  GitBranch,
  GitPullRequest,
  Hand,
  HardHat,
  Ear,
  Lightbulb,
  Hammer,
  BarChart3,

  LayoutGrid,
  Layers,
  Mail,
  MapPin,
  MousePointerClick,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

const EMAIL = "harishpalanisamy14@gmail.com";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }
  })
};

function Reveal({ children, i = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
    >
      {children}
    </motion.div>
  );
}

function Hl({ children, color = "yellow", active }) {
  return (
    <motion.span
      className={`hl hl-${color}`}
      initial={{ backgroundSize: "0% 58%" }}
      {...(active === undefined
        ? { whileInView: { backgroundSize: "100% 58%" }, viewport: { once: true, margin: "-60px" } }
        : { animate: { backgroundSize: active ? "100% 58%" : "0% 58%" } })}
      transition={{ duration: 2.2, ease: [0.45, 0, 0.25, 1], delay: 0.35 }}
    >
      {children}
    </motion.span>
  );
}

function SectionHead({ hand, title, sub, dark = false }) {
  return (
    <div className={`section-head ${dark ? "on-dark" : ""}`}>
      <Reveal>
        <span className="hand-note">{hand}</span>
        <h2>{title}</h2>
      </Reveal>
      {sub ? (
        <Reveal i={1}>
          <p>{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

function useClocks() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  const parts = (tz) => {
    if (!now) return { time: "--:--", status: "coffee first" };
    const time = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz
    }).format(now);
    const hour = Number(new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", hour12: false, timeZone: tz
    }).format(now));
    const status = hour >= 6 && hour < 11 ? "coffee first" : hour >= 23 || hour < 6 ? "asleep" : "online";
    return { time, status };
  };
  return [
    { city: "Tiruppur", code: "IN", home: true, ...parts("Asia/Kolkata") },
    { city: "Dubai", code: "AE", ...parts("Asia/Dubai") },
    { city: "London", code: "GB", ...parts("Europe/London") },
    { city: "New York", code: "US", ...parts("America/New_York") }
  ];
}

function CopyEmail({ className = "" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <span className={`copy-email ${className}`}>
      <span className="copy-email-text">{EMAIL}</span>
      <button type="button" onClick={copy} className="copy-btn" aria-label="Copy email address">
        {copied ? "Copied" : "Copy"}
      </button>
    </span>
  );
}

function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 220 && y > prev + 4);
    if (y < prev - 4 || y < 220) setHidden(false);
  });
  useEffect(() => {
    const ids = ["hats", "journey", "canvas", "work", "desk", "contact"];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-38% 0px -52% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const links = [["hats", "Process"], ["journey", "Growth"], ["canvas", "AI"], ["work", "Work"], ["desk", "Play"], ["contact", "Contact"]];
  return (
    <header className="nav-wrap">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <motion.div
        className="nav-row"
        animate={{ y: hidden ? -120 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="nav-logo" aria-label="Harish P home">
          <span className="nav-logo-photo">
            <Image src="/harish.jpg" alt="" width={72} height={72} />
          </span>
          <strong>HP</strong>
        </a>
        <nav className="nav-center" aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "nav-active" : ""}>{label}</a>
          ))}
        </nav>
        <CopyEmail className="nav-email" />
      </motion.div>
    </header>
  );
}

const heroChips = [
  { label: "LLM · RAG", className: "chip-a", icon: BrainCircuit },
  { label: "Multi-agent", className: "chip-b", icon: Bot },
  { label: "Flutter · .NET", className: "chip-c", icon: Layers },
  { label: "Production fixes", className: "chip-d", icon: ShieldCheck }
];

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const headOpacity = useTransform(scrollYProgress, [0, 0.16, 0.26], [1, 1, 0]);
  const headY = useTransform(scrollYProgress, [0, 0.26], [0, -70]);
  const headBlur = useTransform(scrollYProgress, [0.16, 0.26], ["blur(0px)", "blur(10px)"]);
  const noteOpacity = useTransform(scrollYProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const faceY = useTransform(scrollYProgress, [0, 0.3, 0.55, 0.78], [0, 30, -6, -190]);
  const faceScale = useTransform(scrollYProgress, [0, 0.55, 0.78], [1, 0.94, 0.82]);
  const faceOpacity = useTransform(scrollYProgress, [0.68, 0.8], [1, 0]);
  const thatsOpacity = useTransform(scrollYProgress, [0.42, 0.54, 0.68, 0.78], [0, 1, 1, 0]);
  const thatsY = useTransform(scrollYProgress, [0.42, 0.54], [46, 0]);
  const statementOpacity = useTransform(scrollYProgress, [0.74, 0.88], [0, 1]);
  const statementY = useTransform(scrollYProgress, [0.74, 0.88], [70, 0]);
  const [thatsOn, setThatsOn] = useState(false);
  const [statementOn, setStatementOn] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.5) setThatsOn(true);
    if (v > 0.82) setStatementOn(true);
  });
  const words = [
    { t: ".py", x: "9%", y: "46%" }, { t: "auto layout", x: "76%", y: "44%" },
    { t: "RAG", x: "13%", y: "62%" }, { t: "#1f3dff", x: "84%", y: "58%" },
    { t: "p < 0.05", x: "80%", y: "72%" }, { t: "⌘K", x: "17%", y: "78%" },
    { t: "latency", x: "8%", y: "88%" }, { t: "retention", x: "72%", y: "90%" }
  ];
  return (
    <section id="top" className="hero3" ref={ref}>
      <div className="hero3-sticky">
        {words.map((word, i) => (
          <motion.span
            key={word.t}
            className="hero-word"
            style={{ left: word.x, top: word.y, opacity: noteOpacity }}
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.5 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            aria-hidden="true"
          >
            {word.t}
          </motion.span>
        ))}
        <div className="container hero2-inner">
          <motion.div style={{ opacity: headOpacity, y: headY, filter: headBlur }}>
            <motion.p className="hero2-eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <span className="pulse-dot" /> Tiruppur, India · Ready for onsite · Open To Relocate
            </motion.p>
            <h1 className="hero2-title">
              <span className="line-mask">
                <motion.span className="line-inner" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
                  I build AI <Hl>products,</Hl>
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span className="line-inner hero2-grey" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}>
                  ship apps &amp; fix production.
                </motion.span>
              </span>
            </h1>
            <motion.p className="hero2-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}>
              A Full Stack AI Engineer with hands-on experience.
            </motion.p>
          </motion.div>

          <motion.h2 className="hero3-thats" style={{ opacity: thatsOpacity, y: thatsY }}>
            That&apos;s <Hl active={thatsOn}>me.</Hl><br /><span className="grey">Here&apos;s how I work.</span>
          </motion.h2>

          <div className="hero2-face-wrap">
            <motion.div className="hero-splash-layer" style={{ opacity: noteOpacity }} aria-hidden="true">
              <div className="hero-drift" aria-hidden="true">
                {[
                  { t: "npm run ship", x: -640, y: -90, d: 46, dur: 11 },
                  { t: "git push", x: -600, y: 60, d: -38, dur: 13 },
                  { t: "8px", x: -560, y: -10, d: 30, dur: 9 },
                  { t: "avg()", x: -330, y: 230, d: 42, dur: 12 },
                  { t: "200 OK", x: 520, y: -190, d: -44, dur: 10 },
                  { t: "auto layout", x: 560, y: -140, d: 36, dur: 12 },
                  { t: "+12%", x: 640, y: -80, d: -30, dur: 9 },
                  { t: "SELECT *", x: 600, y: 40, d: 48, dur: 13 },
                  { t: "24/32", x: 540, y: 110, d: -40, dur: 11 },
                  { t: "cohort", x: 620, y: 190, d: 34, dur: 12 },
                  { t: "{ }", x: 360, y: 240, d: -36, dur: 10 },
                  { t: "retention", x: 180, y: 300, d: 44, dur: 14 },
                  { t: "DAU", x: -140, y: 300, d: -32, dur: 11 }
                ].map((word) => (
                  <span
                    key={word.t}
                    className="hero-drift-word"
                    style={{
                      left: `calc(50% + ${word.x}px)`,
                      top: `calc(46% + ${word.y}px)`,
                      "--drift": `${word.d}px`,
                      animationDuration: `${word.dur}s`
                    }}
                  >
                    {word.t}
                  </span>
                ))}
              </div>
            {[
              { t: "git commit", x: -330, y: -150, r: -8, c: "#f05032" },
              { t: "GitHub", x: 320, y: -170, r: 7, c: "#141414" },
              { t: "Docker", x: -395, y: 105, r: 5, c: "#2496ed" },
              { t: "CI/CD \u2713", x: 380, y: 115, r: -6, c: "#57c93c" },
              { t: "REST API", x: -300, y: 205, r: -5, c: "#512bd4" },
              { t: "SQL Server", x: 315, y: 200, r: 8, c: "#a91d22" },
              { t: "LangChain", x: -190, y: -238, r: 4, c: "#1c3c3c" },
              { t: "RAG +40%", x: 205, y: -248, r: -4, c: "#d62a3a" }
            ].map((tag, i) => (
              <motion.span
                key={tag.t}
                className="hero-splash-tag"
                style={{ background: tag.c }}
                initial={{ x: "-50%", y: "-50%", scale: 0.3, opacity: 0, rotate: 0 }}
                animate={{ x: `calc(-50% + ${tag.x}px)`, y: `calc(-50% + ${tag.y}px)`, scale: 1, opacity: 1, rotate: tag.r }}
                transition={{ type: "spring", stiffness: 120, damping: 13, delay: 0.65 + i * 0.08 }}
                aria-hidden="true"
              >
                {tag.t}
              </motion.span>
            ))}
            </motion.div>
            <motion.div className="hero2-note" style={{ opacity: noteOpacity }} initial={{ rotate: -8, x: -24 }} animate={{ rotate: -5, x: 0 }} transition={{ delay: 0.9, duration: 0.6, type: "spring", stiffness: 160, damping: 15 }}>
              Harish P,<br />if we&apos;re being formal
              <svg className="hero2-arrow" viewBox="0 0 90 46" fill="none" aria-hidden="true">
                <path d="M4 6 C 34 34, 58 40, 82 34" stroke="#1f3dff" strokeWidth="3" strokeLinecap="round" />
                <path d="M70 26 L84 34 L69 41" stroke="#1f3dff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
            <motion.div style={{ y: faceY, scale: faceScale, opacity: faceOpacity }} className="hero2-face">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                <Image src="/harish-cutout.png" alt="Harish P" width={1024} height={1024} priority />
              </motion.div>
            </motion.div>
            <motion.div className="hero2-bubble" style={{ opacity: noteOpacity }} initial={{ scale: 0.7, rotate: 6 }} animate={{ scale: 1, rotate: -2 }} transition={{ delay: 1.05, type: "spring", stiffness: 220, damping: 14 }}>
              Hi, I&apos;m Harish
              <motion.span animate={{ rotate: [0, 18, -8, 14, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4 }} className="hero2-hand">
                <Hand size={30} />
              </motion.span>
            </motion.div>
          </div>

          <motion.div className="hero3-statement" style={{ opacity: statementOpacity, y: statementY }}>
            <p className="statement-small">
              I build AI at <span className="company-pill">Venu Softwares</span>, previously{" "}
              <span className="company-pill"><Hl active={statementOn}>Neurozenith</Hl></span>.
            </p>
            <p className="statement-big">
              I <span className="verb-pill verb-blue">listen</span> to users &amp; teams,{" "}
              <span className="verb-pill verb-pink">think</span> product first, and{" "}
              <span className="verb-pill verb-green">ship</span> the AI &amp; the code to{" "}
              <span className="verb-pill verb-outline">real users</span> in <Hl active={statementOn}>production.</Hl>
            </p>
            <div className="hero2-actions">
              <a className="btn btn-dark" href="#work">See selected work <ArrowDown size={17} /></a>
              <a className="btn btn-outline" href="/resumes/Harish-P-AI-Engineer-Resume.pdf" download><Download size={17} /> AI Engineer resume</a>
            </div>
            <div className="hero2-stats">
              <div><strong>40%</strong><span>RAG relevancy lift</span></div>
              <div><strong>30%</strong><span>faster dev turnaround</span></div>
              <div><strong>90%+</strong><span>CNN accuracy · 5,000+ scans</span></div>
              <div><strong>99.9%</strong><span>uptime · enterprise APIs</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["LangChain", "Google ADK", "RAG", "Multi-agent systems", "PyTorch", "TensorFlow", "FastAPI", "Flutter", "C# / .NET", "AWS", "GCP · Vertex AI", "SQL Server"];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i}>{item}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}

const hatSteps = [
  { id: "listen", label: "Listen", icon: Ear, caption: "Listen. 12 asks from the customer to the floor. Only some of them move the numbers." },
  { id: "think", label: "Think", icon: Lightbulb, caption: "Think. Root cause first — payload, contract, database. No guessing endpoints." },
  { id: "build", label: "Build", icon: Hammer, caption: "Build. Model, API and app together, in the stack the product already runs on." },
  { id: "ship", label: "Ship", icon: Rocket, caption: "Ship. Checks, QA, merge to production — Play Store release included." },
  { id: "measure", label: "Measure", icon: BarChart3, caption: "Measure. Relevancy, latency, accuracy, uptime. If it did not move, it did not ship." }
];

const stickyNotes = [
  { from: "Customer", text: "Can we add AI? Everyone has AI.", x: 38, y: 2, r: -2, keep: false },
  { from: "Board", text: "Points booking + channel manager. By Monday.", x: 16, y: 14, r: 2, keep: true, side: "left", sy: 6, metric: "+6.1%", metricNote: "bookings, next quarter" },
  { from: "CFO", text: "\u201cWhere is my money?\u201d is 40% of support tickets.", x: 52, y: 16, r: -1, keep: true, side: "right", sy: 6, metric: "-38%", metricNote: "support tickets" },
  { from: "Marketing", text: "A competitor launched a new feature. Copy it?", x: 2, y: 34, r: 1.5, keep: false },
  { from: "Growth", text: "Activation is down. What do we do?", x: 34, y: 36, r: -2, keep: false },
  { from: "Ops", text: "Payment reached the backend, app shows error.", x: 62, y: 38, r: 2, keep: true, side: "right", sy: 38, metric: "+11%", metricNote: "collection success" },
  { from: "CEO", text: "Users churn right after their first order.", x: 20, y: 54, r: -1, keep: false },
  { from: "Data", text: "Reviews saved under the wrong product ID.", x: 4, y: 66, r: 2, keep: true, side: "left", sy: 66, metric: "1 ID", metricNote: "app = API = database" },
  { from: "PM", text: "Ship by Friday. This Friday.", x: 40, y: 62, r: -2.5, keep: false },
  { from: "Compliance", text: "Three regions, one codebase. Rules differ.", x: 58, y: 64, r: 1, keep: true, side: "right", sy: 70, metric: "3 → 1", metricNote: "codebases for 3 regions" },
  { from: "Eng lead", text: "Rewrite it in a new framework first?", x: 66, y: 82, r: -2, keep: false },
  { from: "Regional", text: "Can our market get its own version?", x: 24, y: 84, r: 1.5, keep: true, side: "left", sy: 36, metric: "Q3", metricNote: "same app, no fork" }
];

function Hats() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [stepIndex, setStepIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(hatSteps.length - 1, Math.floor(v * hatSteps.length));
    setStepIndex((cur) => (cur === idx ? cur : idx));
  });
  const step = hatSteps[stepIndex];
  const goToStep = (i) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / hatSteps.length);
    window.scrollTo({ top, behavior: "smooth" });
  };
  const badge = ["12 new requests", "6 that matter", "6 that matter", "0 open · shipped ✓", "0 open · shipped ✓"][stepIndex];
  return (
    <section id="hats" className="hats3" ref={sectionRef}>
      <div className="hats3-sticky">
        <div className="container">
          <div className="hats2-head">
            <span className="hats2-icon"><HardHat size={64} strokeWidth={1.4} /></span>
            <h2><Hl>Many hats,</Hl><br /><span className="grey">one job:</span> products that work.</h2>
          </div>
          <div className="hat-steps" role="tablist" aria-label="How I work">
            {hatSteps.map((item, i) => {
              const Icon = item.icon;
              const active = stepIndex === i;
              return (
                <span key={item.id} className="hat-step-wrap">
                  <button type="button" role="tab" aria-selected={active} className={active ? "hat-step active" : "hat-step"} onClick={() => goToStep(i)}>
                    {active && <motion.span layoutId="stepPill" className="step-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="hat-step-inner"><Icon size={19} /> {item.label}</span>
                  </button>
                  {i < hatSteps.length - 1 && <span className="hat-step-line" aria-hidden="true" />}
                </span>
              );
            })}
          </div>

          <div className="notes-stage">
            <div className="notes-window">
              <div className="notes-bar">
                <span className="win-dots"><i /><i /><i /></span>
                <span className="notes-title">Production · real requests, sample numbers</span>
                <span className="notes-badge">{badge}</span>
              </div>
              <div className="dash-board">
                <aside className="dash-side">
                  <strong>Harish OS</strong>
                  <span className="dash-nav active">Home</span>
                  <span className="dash-nav">Bookings</span>
                  <span className="dash-nav">Payments</span>
                  <span className="dash-nav">Orders</span>
                  <span className="dash-nav">Insights</span>
                  <small>TVPay · Jumco · Mahan</small>
                </aside>
                <div className="dash-main">
                  <p className="dash-hello">Good morning, team</p>
                  <div className="dash-cards">
                    <div className="dash-card">
                      <small>Collected today · TVPay</small>
                      <strong>₹48,213</strong>
                      <em>+11% vs yesterday</em>
                      <div className="dash-bars" aria-hidden="true">
                        {[38, 55, 42, 70, 58, 84, 66, 92].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
                      </div>
                    </div>
                    <div className="dash-card">
                      <small>Points bookings · Mahan Holidays</small>
                      <strong>1,240 pts</strong>
                      <em>Channel manager synced</em>
                      <span className="dash-chip">WhatsApp ✓ · Email ✓</span>
                    </div>
                    <div className="dash-card">
                      <small>Orders · Jumco</small>
                      <strong>141 items</strong>
                      <em>One real ID, everywhere</em>
                      <span className="dash-chip">Reviews ✓ · Cart ✓</span>
                    </div>
                    <div className="dash-card dash-blue">
                      <small>Next release</small>
                      <strong>Ship it properly</strong>
                      <em>Checks · QA · Play Store</em>
                    </div>
                  </div>
                </div>
                <AnimatePresence>
                  {stepIndex === 3 && (
                    <motion.div
                      className="pr-overlay"
                      initial={{ opacity: 0, y: 40, rotate: -2, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
                      exit={{ opacity: 0, y: -24, scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 190, damping: 19 }}
                    >
                      <small>Pull request · production-fix</small>
                      <h3>One real item ID — app, API and database agree</h3>
                      <ul>
                        <li><Check size={15} /> Design review</li>
                        <li><Check size={15} /> Dev review · 2 approvals</li>
                        <li><Check size={15} /> Checks · 128 / 128</li>
                        <li><Check size={15} /> Staging QA · passed</li>
                      </ul>
                      <span className="pr-merged">Merged → production ✓</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {stickyNotes.map((note, i) => {
              const flown = stepIndex >= 2;
              const struck = stepIndex === 1 && !note.keep;
              const gone = stepIndex >= 2 && !note.keep;
              const left = flown && note.keep ? (note.side === "left" ? "-4%" : "82%") : `${note.x}%`;
              const top = flown && note.keep ? `${note.sy}%` : `${note.y}%`;
              return (
                <motion.article
                  key={note.from}
                  className={`sticky-note ${struck ? "struck" : ""}`}
                  initial={false}
                  animate={{
                    left, top,
                    opacity: gone ? 0 : 1,
                    rotate: flown ? (note.side === "left" ? -2 : 2) : note.r,
                    scale: gone ? 0.8 : 1,
                    x: gone ? (i % 2 ? 260 : -260) : 0
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 19, delay: i * 0.03 }}
                  whileHover={{ rotate: 0, scale: 1.06, zIndex: 30 }}
                >
                  <small>{note.from}</small>
                  <p>{note.text}</p>
                  <AnimatePresence>
                    {stepIndex === 4 && note.keep && (
                      <motion.span
                        className="note-metric"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.25 + i * 0.06 }}
                      >
                        <strong>{note.metric}</strong> {note.metricNote}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={step.id}
              className="hats2-caption"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
            >
              <strong>{step.label}.</strong> {step.caption.replace(`${step.label}. `, "")}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const growthStages = [
  { no: "01", name: "Discover", q: "\u201cIs this for me?\u201d" },
  { no: "02", name: "Onboard", q: "\u201cHow fast do I get value?\u201d" },
  { no: "03", name: "Activate", q: "\u201cDid it actually work?\u201d" },
  { no: "04", name: "Engage", q: "\u201cWhy come back today?\u201d" },
  { no: "05", name: "Convert", q: "\u201cIs it worth paying for?\u201d" },
  { no: "06", name: "Retain", q: "\u201cWhy would I ever leave?\u201d" }
];

function Journey() {
  const [activeStage, setActiveStage] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveStage((v) => (v + 1) % 6), 1500);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="journey" className="section growth3">
      <div className="container">
        <div className="growth3-head">
          <Reveal>
            <h2>Growth, <span className="grey">end to</span> <Hl>end.</Hl></h2>
          </Reveal>
          <Reveal i={1}>
            <p>
              I work on the whole journey, from &ldquo;What is this?&rdquo; to &ldquo;I can&apos;t work without it.&rdquo;
              Each stage has one question the product has to answer. Most of it sits where
              people&apos;s money is on the line, so clarity comes before conversion.
            </p>
          </Reveal>
        </div>

        <div className="growth3-funnel">
          <div className="growth3-chart">
            <svg viewBox="0 0 1200 210" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="funnelFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1f3dff" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#1f3dff" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              <path d="M10 26 L248 46 L486 64 L724 80 L962 94 L1190 104 L1190 210 L10 210 Z" fill="url(#funnelFill)" />
              <motion.path
                d="M10 26 L248 46 C 360 78, 430 150, 620 168 C 820 186, 1020 182, 1190 178"
                fill="none" stroke="#b9b9b4" strokeWidth="2.5" strokeDasharray="8 7"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.4, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.path
                d="M10 26 L248 46 L486 64 L724 80 L962 94 L1190 104"
                fill="none" stroke="#1f3dff" strokeWidth="3.5" strokeLinecap="round"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <path d="M352 104 C 330 128, 310 140, 284 142" fill="none" stroke="#d62a3a" strokeWidth="2.5" strokeDasharray="5 6" />
              <circle cx="358" cy="100" r="6" fill="#d62a3a" />
              <circle cx="358" cy="100" r="14" fill="none" stroke="#d62a3a" strokeOpacity="0.35" strokeWidth="3" />
              {[[10, 26], [248, 46], [486, 64], [724, 80], [962, 94], [1190, 104]].map(([cx, cy], i) => (
                <circle
                  key={i} cx={cx} cy={cy} r={activeStage === i ? 10 : 7}
                  fill={activeStage === i ? "#1f3dff" : "#fff"} stroke="#1f3dff" strokeWidth="3"
                  style={{ transition: "all .35s ease" }}
                />
              ))}
            </svg>
            <span className="growth3-dropoff">↗ <Hl><span className="hl-ink">people drop off here</span></Hl></span>
            <span className="growth3-line-label fixed">fixed</span>
            <span className="growth3-line-label leaky">leaky</span>
          </div>
          <div className="growth3-stages">
            {growthStages.map((stage, i) => (
              <div key={stage.no} className={activeStage === i ? "stage-on" : ""}>
                <small>{stage.no} · {stage.name}</small>
                <strong>{stage.q}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="growth3-cards">
          <Reveal className="growth-card">
            <div className="growth-visual bars-visual" aria-hidden="true">
              {[86, 64, 92, 46, 30, 20].map((h, i) => (
                <motion.i key={i} className={i === 3 ? "leak" : ""} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: i * 0.09, type: "spring", stiffness: 140, damping: 17 }} />
              ))}
              <span className="leak-tag">leak!</span>
            </div>
            <span className="growth-no">01</span>
            <h3>Find the real leak</h3>
            <p>The funnel shows me <em>where</em> people drop. Logs, payloads and five user calls tell me <em>why</em>.</p>
          </Reveal>
          <Reveal i={1} className="growth-card">
            <div className="growth-visual ab-visual" aria-hidden="true">
              <span className="ab-pill">A · control</span>
              <span className="ab-pill ab-win">B · new flow <em>winner ✓</em></span>
            </div>
            <span className="growth-no">02</span>
            <h3>Bet small</h3>
            <p>One hypothesis, the smallest change that could prove it, and a success metric agreed before sign-off.</p>
          </Reveal>
          <Reveal i={2} className="growth-card">
            <div className="growth-visual ship-visual" aria-hidden="true">
              <span className="ship-switch"><i /></span>
              <span className="ship-pcts"><b>10%</b><b>50%</b><b className="on">100%</b></span>
            </div>
            <span className="growth-no">03</span>
            <h3>Ship it properly</h3>
            <p>Prototype in code, ship behind a flag, measure. Experiments get the same craft as the product.</p>
          </Reveal>
          <Reveal i={3} className="growth-card">
            <div className="growth-visual keep-visual" aria-hidden="true">
              <span className="keep-pill green"><Check size={15} /> Fewer steps</span>
              <span className="keep-pill struck-pill">Welcome tour</span>
              <span className="keep-pill green"><Check size={15} /> Visible progress</span>
            </div>
            <span className="growth-no">04</span>
            <h3>Keep or kill</h3>
            <p>What wins goes into the product and the system. What loses gets written down, my own ideas included.</p>
          </Reveal>
        </div>

        <Reveal className="growth3-together">
          <span>Together with</span>
          {["Product", "Engineering", "Data", "Research", "Marketing"].map((team) => (
            <span key={team} className="team-pill"><i />{team}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function HoldToShip() {
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState(null);
  const wrapRef = useRef(null);
  const [shipped, setShipped] = useState(false);
  const timer = useRef(null);
  const start = () => {
    if (shipped) return;
    const startedAt = Date.now();
    timer.current = setInterval(() => {
      const value = Math.min(100, ((Date.now() - startedAt) / 1100) * 100);
      setProgress(value);
      if (value >= 100) {
        clearInterval(timer.current);
        setShipped(true);
      }
    }, 24);
  };
  const stop = () => {
    if (shipped) return;
    clearInterval(timer.current);
    setProgress(0);
  };
  const onMove = (event) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: ((event.clientX - rect.left) / rect.width) * 15,
      y: ((event.clientY - rect.top) / rect.height) * 6
    });
  };
  return (
    <div
      className="hold-wrap"
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={() => setCursor(null)}
    >
      <div className="hold-dots" aria-hidden="true">
        {Array.from({ length: 90 }).map((_, i) => {
          const col = i % 15;
          const row = Math.floor(i / 15);
          const dist = cursor ? Math.hypot(col - cursor.x, (row - cursor.y) * 1.7) : 99;
          const near = Math.max(0, 1 - dist / 3.4);
          return (
            <i
              key={i}
              style={{
                transform: `scale(${1 + near * 2.1})`,
                background: near > 0.12 ? "#1f3dff" : "#c9c9f5",
                opacity: 0.55 + near * 0.45
              }}
            />
          );
        })}
      </div>
      <button
        type="button"
        className={shipped ? "hold-btn shipped" : "hold-btn"}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
      >
        <span className="hold-fill" style={{ width: `${progress}%` }} />
        <span className="hold-label">{shipped ? "✓ Shipped" : "↑ Hold to ship"}</span>
      </button>
      <AnimatePresence>
        {shipped && (
          <>
            {["60fps", "0 bugs", "v2.4", "+12", "ally"].map((tag, i) => (
              <motion.span
                key={tag}
                className="ship-spark"
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={{ opacity: 1, x: [-130, -70, 60, 140, 20][i], y: [-70, 40, -80, 30, 76][i], rotate: [-12, 8, -6, 12, -4][i] }}
                transition={{ type: "spring", stiffness: 160, damping: 15, delay: i * 0.06, opacity: { duration: 0.3, delay: i * 0.06 } }}
              >
                {tag}
              </motion.span>
            ))}
          </>
        )}
      </AnimatePresence>
      <small>press &amp; hold, the field answers</small>
    </div>
  );
}

function Canvas() {
  const [tab, setTab] = useState("Design");
  const [tabPaused, setTabPaused] = useState(false);
  const [tabCycle, setTabCycle] = useState(0);
  useEffect(() => {
    if (tabPaused) return;
    const order = ["Design", "Code", "Ship", "Approved"];
    const id = setInterval(() => {
      setTab((cur) => order[(order.indexOf(cur) + 1) % order.length]);
    }, 1900);
    return () => clearInterval(id);
  }, [tabPaused, tabCycle]);
  return (
    <section id="canvas" className="section canvas3">
      <div className="container">
        <div className="growth3-head">
          <Reveal>
            <h2>AI is <Hl>my new canvas.</Hl><br /><span className="grey">The taste is still mine.</span></h2>
          </Reveal>
          <Reveal i={1}>
            <p>
              I direct it like any other tool, and it takes my work further than I could go alone.
              I stay in sync with the engineers and specialists around me, and we keep looking for
              where it helps each of us most. I show up with working code and real prototypes, so
              their time goes to the hard problems.
            </p>
          </Reveal>
        </div>

        <div className="canvas3-grid">
          <Reveal className="canvas-card">
            <span className="canvas-tag">Flutter · Android</span>
            <div className="phone-mock" aria-hidden="true">
              <div className="phone-notch" />
              <small>9:41 · TVPay</small>
              <strong>Collect payment</strong>
              <span className="phone-amount">₹2,400</span>
              <span className="phone-row"><i className="dot-green" /> Payment received</span>
              <span className="phone-row warn"><i className="dot-amber" /> WhatsApp notify off</span>
              <span className="phone-btn">Done</span>
              <div className="phone-nav"><span>Home</span><span>Collect</span><span>History</span></div>
            </div>
            <h3>Native-feel apps in Flutter.</h3>
            <p>Gestures, states and haptics, tested on a real device in my hand before I call anything done.</p>
            <span className="canvas-no">01</span>
          </Reveal>

          <Reveal i={1} className="canvas-card">
            <span className="canvas-tag">AI · Agents · RAG</span>
            <div className="every-object" aria-hidden="true">
              <p>Every <HardHat size={40} strokeWidth={1.5} /> system<br />here <span className="mini-switch"><i /></span> is<br />mine <Hand size={38} className="every-hand" /></p>
              <small>modelled · wired · measured in production · directed in code</small>
            </div>
            <h3>Agents, made by hand.</h3>
            <p>I modelled the agents, the retrieval and the guardrails, then animated them in code.</p>
            <span className="canvas-no">02</span>
          </Reveal>

          <Reveal className="canvas-card">
            <span className="canvas-tag">.NET · Git</span>
            <div className="frame-window">
              <div className="frame-bar"><span className="win-dots"><i /><i /><i /></span><span>{tab === "Ship" ? "zsh — production" : "Bookings.cs"}</span></div>
              <div className="frame-body">
                {tab === "Design" && (
                  <div className="frame-design">
                    <span className="frame-selection">Section / Bookings</span>
                    <div className="frame-cols"><i>Points</i><i className="sel">Channel</i><i>Notify</i></div>
                    <small>3 cols · gap 16</small>
                  </div>
                )}
                {tab === "Code" && (
                  <pre className="frame-code">{`public async Task<Book> Reserve(Points p)
{
    var room = await _channel.Sync(p);
    await _whatsApp.Send(room);
    await _email.Send(room);
    return room;
}`}</pre>
                )}
                {tab === "Ship" && (
                  <pre className="frame-term">{`> git commit -m "feat(bookings): points + channel"
[main 3f9c2a1] 3 files, +148 -12
> git push origin feat/bookings
✓ preview deployed · review requested`}</pre>
                )}
                {tab === "Approved" && (
                  <div className="frame-approved">
                    <span className="approved-badge"><Check size={20} /> Approved</span>
                    <p>Design ✓ · Dev ✓ · Checks 128/128 · QA ✓</p>
                  </div>
                )}
              </div>
              <div className="frame-tabs" onMouseEnter={() => setTabPaused(true)} onMouseLeave={() => setTabPaused(false)}>
                {["Design", "Code", "Ship", "Approved"].map((name) => (
                  <button key={name} type="button" className={tab === name ? "frame-tab on" : "frame-tab"} onClick={() => { setTab(name); setTabCycle((v) => v + 1); }}>{name}</button>
                ))}
              </div>
            </div>
            <h3>From frame to merged PR.</h3>
            <p>I design whole flows, write the code and open the PR. Engineers review it like anyone else&apos;s.</p>
            <span className="canvas-no">03</span>
          </Reveal>

          <Reveal i={1} className="canvas-card">
            <span className="canvas-tag">Motion</span>
            <HoldToShip />
            <h3>Interfaces you can feel.</h3>
            <p>Springs, states and micro-interactions, tuned by hand until they feel right.</p>
            <span className="canvas-no">04</span>
          </Reveal>
        </div>

        <div className="canvas3-bottom">
          <Reveal className="canvas-mini">
            <div className="context-bar" aria-hidden="true">
              <span className="context-fill" />
              <span className="context-hatched" />
              <em className="context-tag">not past here</em>
            </div>
            <div className="context-labels"><span>context window</span><span className="red">don&apos;t trust</span></div>
            <div className="context-legend"><span><i className="c-blue" />files</span><span><i className="c-pink" />shell</span><span><i className="c-green" />browser</span><span><i className="c-ink" />MCP</span></div>
            <span className="canvas-tag inline">I know how it works</span>
            <h3>Context, tools, limits.</h3>
            <p>I know what the model is good at, how much context it can hold, and where I stop trusting its output.</p>
          </Reveal>
          <Reveal i={1} className="canvas-mini">
            <div className="hub-diagram" aria-hidden="true">
              <svg className="hub-lines" viewBox="0 0 400 190" preserveAspectRatio="none">
                <path d="M118 26 L168 78" />
                <path d="M128 88 L162 96" />
                <path d="M118 152 L168 118" />
                <path d="M238 96 L292 88" />
                <circle cx="168" cy="78" r="4" fill="#57c93c" stroke="none" />
                <circle cx="162" cy="96" r="4" fill="#e91e8c" stroke="none" />
                <circle cx="168" cy="118" r="4" fill="#57c93c" stroke="none" />
                <circle cx="238" cy="96" r="4" fill="#1f3dff" stroke="none" />
              </svg>
              <span className="hub-pill">SQL Server</span>
              <span className="hub-pill">Insights</span>
              <span className="hub-pill">Research</span>
              <span className="hub-core">hub<small>custom</small></span>
              <span className="hub-pill context-pill">context</span>
              <small className="hub-note">in every prompt</small>
            </div>
            <span className="canvas-tag inline">I direct, it drafts</span>
            <h3>Every decision is still mine.</h3>
            <p>AI drafts. I set the business goal, bring the data, and review every line before it ships.</p>
          </Reveal>
          <Reveal i={2} className="canvas-mini">
            <div className="bar-diagram" aria-hidden="true">
              <span className="bar-label">the bar</span>
              <span className="bar-line" />
              <span className="bar-pill crafted"><Check size={14} /> crafted</span>
              <span className="bar-pill looks">× looks AI-made</span>
            </div>
            <span className="canvas-tag inline">The bar doesn&apos;t move</span>
            <h3>If it looks AI-made, it doesn&apos;t ship.</h3>
            <p>AI speeds up the work. It doesn&apos;t lower the standard for what goes out.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "Mahan Holidays — points booking + channel manager",
    cat: "Production",
    year: "2026",
    body: "Points-based booking system with channel manager integration, WhatsApp and email integration — designed, built and shipped solo, end to end, with no one else's help.",
    tags: [".NET", "Channel Manager", "WhatsApp API", "Email"],
    color: "blue"
  },
  {
    title: "TVPay — employee collect-payment app",
    cat: "Production",
    year: "2026",
    body: "Flutter mobile app for employee payment collection. Root-caused the case where payment reaches the backend but WhatsApp notification fails — the app now closes, refreshes and warns honestly instead of showing a false failure.",
    tags: ["Flutter", "REST API", "Payments", "WhatsApp"],
    color: "yellow"
  },
  {
    title: "VenuBill — billing software app",
    cat: "Production",
    year: "2026",
    body: "Flutter billing application with category/brand services on real production endpoints and a Play Store release pipeline — signing, package and bundle handled end to end.",
    tags: ["Flutter", "Billing", "Play Store"],
    color: "red"
  },
  {
    title: "Jumco — production e-commerce app",
    cat: "Production",
    year: "2026",
    body: "Flutter app with catalog, ratings and reviews, coupons and orders on REST APIs — plus the cross-stack product-ID fix verified against live SQL Server data.",
    tags: ["Flutter", "C#/.NET", "SQL Server", "Play Store"],
    color: "yellow"
  },
  {
    title: "Open Air — Agentic AI Desktop Controller",
    github: "https://github.com/Harish14-Hub/Open-Air",
    cat: "AI",
    year: "2026",
    body: "Autonomous, Telegram-integrated agent for hands-free OS management and browser automation, running on-device SLMs with zero cloud dependency.",
    tags: ["Python", "Ollama · Phi-3", "Playwright", "PyAutoGUI"],
    color: "blue"
  },
  {
    title: "AI-Based Healthcare Assistant",
    cat: "AI",
    year: "2026",
    body: "Multimodal clinical assistant combining microscopic image diagnosis with conversational medical intelligence, guidelines and report generation.",
    tags: ["Gemini API", "Streamlit", "NLP"],
    color: "red"
  },
  {
    title: "Recommendation & Sales Forecasting",
    cat: "ML",
    year: "2026",
    body: "Collaborative filtering on PySpark pipelines, regression forecasting and K-Means customer segmentation — evaluated with RMSE and silhouette score.",
    tags: ["PySpark", "TensorFlow", "Scikit-learn"],
    color: "ink"
  },
  {
    title: "Relax.AI — Emotional Engine",
    cat: "ML",
    year: "2025",
    body: "Empathetic dialogue platform detecting sentiment nuance with transformer embeddings and stateful conversational memory. +35% user retention.",
    tags: ["NLP", "Transformers", "Deep Learning"],
    color: "yellow"
  },
  {
    title: "LLM Multimodal Diagnostic Analyzer",
    cat: "AI",
    year: "2023",
    body: "Research-grade platform turning high-resolution biomedical imagery into natural-language diagnostic reports with multi-stage LLM evaluation.",
    tags: ["Gemini API", "Python", "Streamlit"],
    color: "blue"
  },
  {
    title: "Personalized Health Intelligence Agent",
    cat: "AI",
    year: "2024",
    body: "Wellness engine giving lifestyle and nutrition recommendations from bio-metrics, with OpenAI function calling and validated structured outputs.",
    tags: ["OpenAI API", "Flask", "Function Calling"],
    color: "red"
  },
  {
    title: "Textile Sizing Mill ERP",
    cat: "Production",
    year: "2026",
    body: "Enterprise .NET Web API across customer orders, dyeing, sizing, weaving and warehouses — stock-first rules, guarded validations, 80+ endpoints for the frontend team.",
    tags: [".NET Web API", "EF6", "SQL Server", "Postman"],
    color: "ink"
  }
];

function Work() {
  const filters = ["All", "AI", "ML", "Production"];
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.cat === filter);
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead
          hand="real systems, real numbers"
          title={<>Selected <Hl>work.</Hl></>}
          sub="Production apps, agentic systems and ML products I designed, built and helped ship. Filter by the hat you are hiring for."
        />
        <Reveal>
          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "filter-btn active" : "filter-btn"} onClick={() => setFilter(f)}>
                {filter === f && <motion.span layoutId="filterPill" className="filter-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span>{f}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.92, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, rotate: -0.6 }}
                className={`work-card work-${project.color}`}
              >
                <div className="work-top">
                  <span className="work-cat">{project.cat}</span>
                  <span className="work-year">{project.year}</span>
                </div>
                <h3>
                  <Hl color={["blue", "yellow", "green"][projects.indexOf(project) % 3]}>
                    {project.title.split(" — ")[0]}
                  </Hl>
                  {project.title.includes(" — ") ? ` — ${project.title.split(" — ").slice(1).join(" — ")}` : ""}
                </h3>
                <p>{project.body}</p>
                <div className="tag-row">
                  {project.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                {project.github && (
                  <a className="work-github" href={project.github} target="_blank" rel="noreferrer">
                    <GitBranch size={16} /> github.com/Harish14-Hub/Open-Air <ArrowUpRight size={15} />
                  </a>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

const roles = [
  {
    period: "Jun 2026 — Present",
    title: "Full Stack AI Engineer",
    org: "Venu Softwares · Tiruppur",
    points: [
      "Production agentic AI workflows and LLM orchestration — 30% faster developer turnaround.",
      "Shipped and maintained the Jumco Flutter e-commerce app and its Play Store releases.",
      "Enterprise C#/.NET backends with real-time APIs and webhooks at 99.9% uptime, CI/CD on Linux."
    ],
    color: "exp-yellow"
  },
  {
    period: "Sep 2025 — May 2026",
    title: "AI Engineer",
    org: "Neurozenith Codecrafters · Coimbatore",
    points: [
      "Enterprise GenAI with Python, LangChain and advanced prompt engineering in Agile teams.",
      "Multi-agent systems on Google ADK with Gemini + Claude fallback for high availability.",
      "Modular RAG architectures that lifted query context relevancy by 40%."
    ],
    color: "exp-blue"
  },
  {
    period: "Jan 2024 — Mar 2024",
    title: "Data Analytics & Computer Vision Intern",
    org: "NoviTech · Coimbatore",
    points: [
      "CNNs for COVID-19 detection from chest X-rays across 5,000+ medical scans.",
      "Preprocessing, noise reduction and augmentation for class imbalance — 90%+ accuracy.",
      "Dashboards visualising diagnostic confidence for clinical review."
    ],
    color: "exp-red"
  }
];

function Experience() {
  return (
    <section id="experience" className="section section-cream">
      <div className="container">
        <SectionHead
          hand="scroll — the cards stack"
          title={<>Experience, <Hl>stacked.</Hl></>}
          sub="Three rooms, one thread: build the model, ship the product, own what happens after release."
        />
        <div className="exp-stack">
          {roles.map((role, i) => (
            <motion.article
              key={role.title}
              className={`exp-card ${role.color}`}
              style={{ top: `${96 + i * 22}px` }}
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 1.4 : -1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.5 : -0.5 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="exp-meta">
                <span>{role.period}</span>
                <span className="exp-index">0{i + 1}</span>
              </div>
              <h3>
                {role.title === "Full Stack AI Engineer" ? <>Full Stack AI <Hl color="blue">Engineer</Hl></>
                  : role.title === "AI Engineer" ? <>AI <Hl><span className="hl-ink">Engineer</span></Hl></>
                  : role.title.includes("Computer Vision Intern") ? <>Data Analytics &amp; <Hl><span className="hl-ink">Computer Vision Intern</span></Hl></>
                  : role.title}
              </h3>
              <p className="exp-org">{role.org}</p>
              <ul>
                {role.points.map((point) => (
                  <li key={point}><Check size={16} /> {point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillDesk = [
  { name: "Python", mark: "Py", logo: "python", color: "#3776ab", comment: "Python — my default. APIs, agents, pipelines, everything starts here.", tags: ["def ship():", "FastAPI", "async", "pip install", "agents", "pipelines"] },
  { name: "LangChain", mark: "LC", logo: "langchain", color: "#1c3c3c", comment: "LangChain — RAG chains and tool-using agents in production.", tags: ["chain", "tools", "retriever", "memory", "agents", "LCEL"] },
  { name: "Google ADK", mark: "ADK", logo: "google", color: "#4285f4", comment: "Google ADK — multi-agent orchestration with Gemini + Claude fallback.", tags: ["multi-agent", "Gemini", "fallback", "orchestrate", "ADK", "tools"] },
  { name: "RAG", mark: "RAG", logo: null, color: "#d62a3a", comment: "RAG — custom chunking + embeddings, +40% context relevancy.", tags: ["chunk", "embed", "retrieve", "+40%", "rerank", "context"] },
  { name: "PyTorch", mark: "PT", logo: "pytorch", color: "#ee4c2c", comment: "PyTorch — deep learning models, trained and evaluated properly.", tags: ["tensor", "train", "epoch", "loss ↓", "GPU", "checkpoint"] },
  { name: "TensorFlow", mark: "TF", logo: "tensorflow", color: "#ff6f00", comment: "TensorFlow — forecasting and recommendation models.", tags: ["forecast", "recommend", "Keras", "serving", "model", "metrics"] },
  { name: "FastAPI", mark: "FA", logo: "fastapi", color: "#05998b", comment: "FastAPI — async inference APIs for cross-platform clients.", tags: ["async", "/predict", "200 OK", "Pydantic", "uvicorn", "latency"] },
  { name: "Flutter", mark: "Fl", logo: "flutter", color: "#02569b", comment: "Flutter — Jumco, TVPay and VenuBill, shipped to real users.", tags: ["TVPay", "Jumco", "VenuBill", "hot reload", "Play Store", "widgets"] },
  { name: "C# / .NET", mark: "C#", logo: "dotnet", color: "#512bd4", comment: "C# / .NET — billing, textile ERP and hotel backends at 99.9% uptime.", tags: ["Web API", "99.9%", "EF6", "billing", "textile", "hotel"] },
  { name: "SQL Server", mark: "SQL", logo: null, color: "#a91d22", comment: "SQL Server — where I verify the fix before I call it fixed.", tags: ["SELECT *", "JOIN", "verify first", "FK", "stored proc", "index"] },
  { name: "AWS", mark: "AWS", logo: null, color: "#232f3e", comment: "AWS — ML Engineer Associate in progress, April 2027.", tags: ["SageMaker", "EC2", "S3", "Apr 2027", "in progress", "deploy"] },
  { name: "GCP", mark: "GCP", logo: "googlecloud", color: "#34a853", comment: "GCP + Vertex AI — model deployment and monitoring.", tags: ["Vertex AI", "deploy", "monitor", "BigQuery", "Cloud Run", "drift"] },
  { name: "Docker", mark: "Dk", logo: "docker", color: "#2496ed", comment: "Docker — same build on my laptop and the Linux server.", tags: ["image", "container", "compose", "same build", "Linux", "ship it"] },
  { name: "Ollama", mark: "Ol", logo: "ollama", color: "#141414", comment: "Ollama — on-device SLMs, zero cloud dependency. See Open Air.", tags: ["on-device", "SLM", "zero cloud", "Open Air", "local", "private"] },
  { name: "OpenCV", mark: "CV", logo: "opencv", color: "#5c3ee8", comment: "OpenCV — 5,000+ medical scans, 90%+ CNN accuracy.", tags: ["5,000+ scans", "90%+", "CNN", "diagnosis", "vision", "preprocess"] },
  { name: "PySpark", mark: "PS", logo: "apachespark", color: "#e25a1c", comment: "PySpark — recommendation pipelines on real interaction data.", tags: ["pipeline", "big data", "recommend", "ETL", "cluster", "features"] },
  { name: "Gemini API", mark: "Gm", logo: "googlegemini", color: "#8e75ff", comment: "Gemini API — multimodal diagnosis and clinical assistants.", tags: ["multimodal", "vision", "clinical", "long context", "fast", "tools"] },
  { name: "Claude API", mark: "Cl", logo: "anthropic", color: "#d97757", comment: "Claude API — second model in the fallback chain, always.", tags: ["fallback", "reasoning", "code review", "long context", "safe", "drafts"] },
  { name: "Vector DB", mark: "VDB", logo: null, color: "#0f766e", comment: "Vector DB — semantic search that survives production data.", tags: ["embeddings", "cosine", "ANN", "semantic", "index", "recall"] },
  { name: "CI/CD", mark: "CI", logo: "githubactions", color: "#b45309", comment: "CI/CD — zero-downtime deploys on private Linux servers.", tags: ["build ✓", "test ✓", "deploy", "zero downtime", "Linux", "rollback"] }
];

/* Apps space: Harish will drop his own app images later.
   Put files in public/apps/ with these exact names and they appear automatically. */
const appDesk = [
  { name: "TVPay", color: "#7ac70c", file: "tvpay.png", comment: "TVPay — employee collect-payment app" },
  { name: "Jumco", color: "#f59e0b", file: "jumco.png", comment: "Jumco — production e-commerce" },
  { name: "Mahan Holidays", color: "#0ea5e9", file: "mahan-holidays.png", comment: "Mahan Holidays — points booking + channel manager" },
  { name: "VenuBill", color: "#1f3dff", file: "venubill.png", comment: "VenuBill — billing software app" },
  { name: "Open Air", color: "#141414", file: "open-air.png", comment: "Open Air — agentic desktop controller" },
  { name: "Textile ERP", color: "#9333ea", file: "textile-erp.png", comment: "Textile Sizing Mill ERP" },
  { name: "Relax.AI", color: "#ec4899", file: "relax-ai.png", comment: "Relax.AI — emotional dialogue engine" },
  { name: "Healthcare AI", color: "#dc2626", file: "healthcare-ai.png", comment: "Healthcare Assistant" }
];

const messTags = [
  "Accept", "Tab →", "Thinking...", "⌘K", "now playing", "focus mix", "you", "PM", "eng",
  "Done", "Reticulating...", "Accept", "Tab →", "on repeat", "Harish", "Thinking...", "⌘K", "Accept"
];

function Desk() {
  const [mode, setMode] = useState("skills");
  const [auto, setAuto] = useState(true);
  const [cleaning, setCleaning] = useState(false);
  const [debris, setDebris] = useState([]);
  const [comment, setComment] = useState("Click a skill — its comment erupts like volcano debris and falls to the bottom. The vacuum cleans it up.");
  const boardRef = useRef(null);
  const [appImages, setAppImages] = useState([]);
  useEffect(() => {
    fetch("/apps/manifest.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => setAppImages(Array.isArray(list) ? list : []))
      .catch(() => setAppImages([]));
  }, []);
  const debrisId = useRef(0);
  const mess = !auto;

  const erupt = (item, event) => {
    setComment(item.comment);
    const board = boardRef.current;
    if (!board || !event?.currentTarget) return;
    const boardRect = board.getBoundingClientRect();
    const rect = event.currentTarget.getBoundingClientRect();
    const originX = rect.left - boardRect.left + rect.width / 2;
    const originY = rect.top - boardRect.top + rect.height / 2;
    const floorY = boardRect.height - 54;
    const words = [item.comment, ...(item.tags || [])];
    const pieces = words.map((text, i) => {
      const spread = (i / Math.max(1, words.length - 1) - 0.5) * 2;
      const dx = spread * (150 + Math.random() * 260) + (Math.random() * 70 - 35);
      const peak = Math.max(80, Math.min(150 + Math.random() * 230 + (i === 0 ? 90 : 0), originY - 64));
      const restX = Math.max(50, Math.min(boardRect.width - 130, originX + dx));
      return {
        id: ++debrisId.current,
        text,
        main: i === 0,
        color: item.color || "#1f3dff",
        x: originX,
        y: originY,
        dx: restX - originX,
        peak,
        floor: floorY - originY - Math.random() * 30,
        rotate: Math.random() * 36 - 18,
        delay: i * 0.045,
        suckX: boardRect.width - 215 - originX,
        suckY: boardRect.height - 88 - originY
      };
    });
    setDebris((cur) => [...cur, ...pieces].slice(-110));
  };

  const cleanUp = () => {
    if (cleaning) return;
    if (!mess && debris.length === 0) {
      setComment("Already clean. Click a skill for the volcano, vacuum to clean.");
      return;
    }
    setCleaning(true);
    window.setTimeout(() => {
      setDebris([]);
      setAuto(true);
      setCleaning(false);
      setComment("Clean. Everything in its place. Mostly.");
    }, 1750);
  };

  return (
    <section id="desk" className="section desk2">
      <div className="container">
        <Reveal className="desk2-head">
          <span className="about-pill">About me</span>
          <h2><Hl>Every</Hl>thing in its place. <span className="grey">Mostly.</span></h2>
          <p>Every skill I ship with, real logos and all. Click one — its comment erupts like a volcano. Drag to make a mess, vacuum to clean.</p>
        </Reveal>

        <Reveal className="desk2-board-wrap">
          <div className="desk2-board" ref={boardRef}>
            <div className="desk2-controls">
              <div className="desk2-toggle" role="tablist" aria-label="Skills or apps">
                {["skills", "apps"].map((name) => (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={mode === name}
                    className={mode === name ? "on" : ""}
                    onClick={() => setMode(name)}
                  >
                    {mode === name && (
                      <motion.span
                        layoutId="deskTogglePill"
                        className="desk-toggle-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="desk-toggle-label">{name === "skills" ? "Skills" : "Apps"}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="auto-layout"
                aria-pressed={auto}
                onClick={() => {
                  setAuto((value) => !value);
                  setComment(auto ? "Mess mode. The vacuum is the rescue." : "Auto layout on. Tidy again.");
                }}
              >
                <LayoutGrid size={16} /> Auto layout
                <span className={auto ? "switch on" : "switch"}><i /></span>
              </button>
            </div>

            <motion.figure
              className="desk2-photo"
              drag
              dragElastic={0.16}
              whileDrag={{ scale: 1.05, rotate: 0, zIndex: 45 }}
              initial={{ opacity: 0, y: 40, rotate: -7 }}
              whileInView={{ opacity: 1, y: 0 }}
              animate={mode === "skills" ? { x: 0, y: 0, rotate: -4 } : { x: 34, y: 0, rotate: 3 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 150, damping: 16 }}
            >
              <Image src="/harish.jpg" alt="Harish P" width={1024} height={1024} />
              <figcaption>Harish, probably debugging.</figcaption>
            </motion.figure>

            {mode === "skills" ? (
              <div className="desk2-grid">
                <AnimatePresence mode="popLayout">
                  {skillDesk.map((item, i) => {
                    const offX = ((i * 53) % 90) - 45;
                    const offY = 130 + ((i * 37) % 110);
                    const offR = ((i * 29) % 31) - 15;
                    return (
                      <motion.button
                        type="button"
                        key={`${auto}-${item.name}`}
                        className="desk2-item"
                        drag
                        dragElastic={0.18}
                        whileDrag={{ scale: 1.14, rotate: 0, zIndex: 40 }}
                        whileHover={{ rotate: i % 2 ? 2 : -2 }}
                        whileTap={{ scale: 0.92 }}
                        initial={{ opacity: 0, scale: 0.85, x: mess ? 0 : offX, y: mess ? 0 : offY, rotate: mess ? 0 : offR }}
                        animate={{ opacity: 1, scale: 1, x: mess ? offX : 0, y: mess ? offY : 0, rotate: mess ? offR : 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: "spring", stiffness: 190, damping: 19, delay: i * 0.03 }}
                        onClick={(event) => erupt(item, event)}
                        aria-label={`${item.name}: ${item.comment}`}
                      >
                        <span className="desk2-icon" style={{ background: item.color }}>
                          {!item.logo && <span className="desk2-mark">{item.mark}</span>}
                          {item.logo && skillLogos[item.logo] && (
                            <svg className="desk2-logo" viewBox="0 0 24 24" aria-hidden="true">
                              <path d={skillLogos[item.logo]} fill="#fff" />
                            </svg>
                          )}
                        </span>
                        <span className="desk2-label"><small>{String(i + 1).padStart(2, "0")}</small> {item.name.toLowerCase()}</span>
                        {auto && i < skillDesk.length - 1 && <span className="gap-badge" aria-hidden="true">{i + 1}</span>}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            ) : (
              <div className="apps-space">
                <div className="apps-space-grid">
                  {appDesk.map((app, i) => (
                    <button
                      key={app.name}
                      type="button"
                      className="app-slot"
                      onClick={(event) => erupt({ ...app, tags: [app.name] }, event)}
                    >
                      <span className="app-slot-frame">
                        {!appImages.includes(app.file) && (
                          <span className="app-letter" style={{ background: app.color }} aria-hidden="true">
                            {app.name.charAt(0)}
                          </span>
                        )}
                        <img
                          src={`/apps/${app.file}`}
                          alt={app.name}
                          loading="lazy"
                          style={{ opacity: appImages.includes(app.file) ? 1 : 0 }}
                          onLoad={() => setAppImages((list) => (list.includes(app.file) ? list : [...list, app.file]))}
                          onError={(event) => { event.currentTarget.style.display = "none"; }}
                        />
                      </span>
                      <span className="desk2-label"><small>{String(i + 1).padStart(2, "0")}</small> {app.name.toLowerCase()}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {mess && (
                <div className="mess-pile" aria-hidden="true">
                  {messTags.map((tag, i) => (
                    <motion.span
                      key={`${tag}-${i}`}
                      className={`mess-tag tone-${i % 5}`}
                      initial={{ opacity: 0, y: -180, rotate: i % 2 ? 24 : -24 }}
                      animate={{ opacity: 1, y: 0, rotate: ((i * 23) % 25) - 12 }}
                      exit={{ opacity: [1, 1, 0], x: 820, y: 46, scale: 0.15, rotate: 200 }}
                      transition={{ type: "spring", stiffness: 150, damping: 16, delay: i * 0.05 }}
                      style={{ left: `${4 + ((i * 53) % 82)}%`, bottom: `${8 + ((i * 29) % 64)}px` }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              )}
            </AnimatePresence>

            <div className="debris-layer" aria-hidden="true">
              <AnimatePresence>
                {debris.map((piece) => (
                  <motion.span
                    key={piece.id}
                    className={piece.main ? "debris-tag main" : "debris-tag"}
                    style={{ left: piece.x, top: piece.y, background: piece.color }}
                    initial={{ opacity: 0, x: "-50%", y: "-50%", scale: 0.6, rotate: 0 }}
                    animate={
                      cleaning
                        ? {
                            opacity: [1, 1, 0],
                            x: [piece.dx, piece.suckX],
                            y: [piece.floor, piece.suckY],
                            scale: [1, 0.12],
                            rotate: piece.rotate + 260
                          }
                        : {
                            opacity: [0, 1, 1, 1],
                            x: ["-50%", `calc(-50% + ${piece.dx * 0.55}px)`, `calc(-50% + ${piece.dx}px)`],
                            y: ["-50%", `calc(-50% - ${piece.peak}px)`, `calc(-50% + ${piece.floor}px)`],
                            scale: [0.6, 1.08, 1],
                            rotate: [0, piece.rotate * 1.6, piece.rotate]
                          }
                    }
                    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2, delay: 0 } }}
                    transition={
                      cleaning
                        ? { duration: 0.95, delay: (piece.id % 14) * 0.035, ease: [0.55, 0, 0.85, 0.45] }
                        : { duration: 1.25, delay: piece.delay, times: [0, 0.42, 1], ease: ["easeOut", "easeIn"] }
                    }
                  >
                    {piece.text}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              className="vacuum"
              onClick={cleanUp}
              animate={cleaning ? { x: [-30, -360, -640, -180, 0], rotate: [0, -4, 3, -2, 0] } : { x: 0, rotate: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Vacuum: clean up the desk"
            >
              <span className="vacuum-bubble">Click to clean up</span>
              <svg viewBox="0 0 300 190" aria-hidden="true">
                <path d="M64 168 L150 66 Q168 44 196 52" fill="none" stroke="#3a3a42" strokeWidth="13" strokeLinecap="round" />
                <path d="M64 168 L150 66 Q168 44 196 52" fill="none" stroke="#1f3dff" strokeWidth="5" strokeLinecap="round" strokeDasharray="26 18" />
                <rect x="18" y="160" width="96" height="20" rx="9" fill="#23232a" />
                <rect x="18" y="160" width="96" height="8" rx="4" fill="#1f3dff" />
                <ellipse cx="222" cy="128" rx="66" ry="48" fill="#23232a" />
                <ellipse cx="222" cy="112" rx="58" ry="36" fill="#33333d" />
                <path d="M186 92 Q222 66 258 92" fill="none" stroke="#1f3dff" strokeWidth="10" strokeLinecap="round" />
                <circle cx="252" cy="162" r="17" fill="#17171c" />
                <circle cx="252" cy="162" r="7" fill="#1f3dff" />
                <circle cx="196" cy="166" r="13" fill="#17171c" />
                <circle cx="196" cy="166" r="5" fill="#8f96ff" />
              </svg>
            </motion.button>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.p
            key={comment}
            className="desk2-comment"
            initial={{ opacity: 0, y: 14, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            aria-live="polite"
          >
            {comment}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}

const resumes = [
  { label: "AI Engineer", file: "/resumes/Harish-P-AI-Engineer-Resume.pdf", note: "LLM · RAG · Agentic AI" },
  { label: "ML Engineer", file: "/resumes/Harish-P-ML-Engineer-Resume.pdf", note: "Deep learning · NLP · CV" },
  { label: "Forward Deployed Engineer", file: "/resumes/Harish-P-Forward-Deployed-Engineer-Resume.pdf", note: "AI solutions · customer deployment" }
];

function Proof() {
  return (
    <section className="section section-cream">
      <div className="container">
        <SectionHead
          hand="paper trail"
          title={<>Proof, on <Hl color="blue">paper.</Hl></>}
          sub="B.E. Computer Science, Nehru Institute of Technology (2022–2026, 78%). AWS Certified Machine Learning Engineer – Associate, in progress for April 2027."
        />
        <div className="proof-grid">
          <Reveal className="proof-card">
            <h3>Honours & <Hl>achievements</Hl></h3>
            <div className="honours-stats">
              <div><strong>20+</strong><span>hackathons</span></div>
              <div><strong>50+</strong><span>paper presentations</span></div>
              <div><strong>10+</strong><span>international conferences</span></div>
            </div>
            <ul className="proof-list">
              <li><Check size={16} /> National Finalist — Tata Crucible Campus Quiz, 2024</li>
              <li><Check size={16} /> 2nd Prize — CRETECH-2k25, AI project innovation</li>
              <li><Check size={16} /> <span><b className="blue-num">20+</b> hackathons — HackFest 2k24, Code O Clock, SRM 24-Hour & more</span></li>
              <li><Check size={16} /> <span><b className="blue-num">50+</b> paper presentations — TECHATHON, ICTBS, ICETFE, New-Gen</span></li>
              <li><Check size={16} /> <span><b className="blue-num">10+</b> international conferences attended</span></li>
              <li><Check size={16} /> Student Ambassador — Let&apos;s Upgrade & Internshala, 500+ outreach</li>
            </ul>
          </Reveal>
          <div className="resume-stack">
            {resumes.slice(0, 1).map((resume, i) => (
              <Reveal key={resume.label} i={i}>
                <motion.a
                  className="resume-card"
                  href={resume.file}
                  download
                  whileHover={{ x: 8, rotate: -0.5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                  <span>
                    <strong>{resume.label} resume</strong>
                    <small>{resume.note} · PDF</small>
                  </span>
                  <Download size={20} />
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const clocks = useClocks();
  return (
    <footer id="contact" className="footer3">
      <div className="container">
        <div className="footer3-top">
          <Reveal>
            <h2>Based in Tiruppur.<br /><span>Working with Dubai,<br />London &amp; remote teams<br />on their time too.</span></h2>
            <p className="footer3-sub">
              AI Engineer, ML Engineer or Forward Deployed roles — remote, India, or Dubai onsite. Ready to relocate and join onsite.
              I bring the model, the product around it, and the production fix after.
            </p>
            <div className="footer3-actions">
              <CopyEmail className="footer3-email" />
              <a className="btn btn-yellow" href={`mailto:${EMAIL}?subject=Role%20for%20Harish%20P`}>
                <Mail size={17} /> Email me
              </a>
            </div>
          </Reveal>
          <Reveal i={1} className="footer3-clocks-wrap">
            <div className="footer3-clocks" aria-label="Local times">
              {clocks.map((clock) => (
                <div key={clock.city} className={clock.home ? "clock-card home" : "clock-card"}>
                  {clock.home && <span className="home-base">home base</span>}
                  <span className="clock-city">{clock.city} <small>{clock.code}</small></span>
                  <strong>{clock.time}</strong>
                  <span className="clock-status"><i /> {clock.status}</span>
                  <span className="clock-bar"><i style={{ width: clock.home ? "72%" : "46%" }} /></span>
                </div>
              ))}
            </div>
            <span className="online-pill">✦ everyone online 15:00–18:00 Tiruppur</span>
          </Reveal>
        </div>

        <div className="footer3-links">
          <div>
            <a href="https://www.linkedin.com/in/harish-p-30975126a" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Harish14-Hub" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="/resumes/Harish-P-AI-Engineer-Resume.pdf" download>Resume ↓</a>
            <a href="tel:+918344606549">+91 83446 06549</a>
          </div>
          <a href="#top" className="to-top3">↑ Back to top</a>
        </div>

        <div className="footer3-big" aria-hidden="true">
          Haris<span className="big-green">h</span>
        </div>
        <div className="footer3-meta">
          <span>© 2026 Harish P</span>
          {/* <span>Designed &amp; coded with ♥ in Tiruppur</span> */}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Hats />
      <Journey />
      <Canvas />
      <Work />
      <Experience />
      <Desk />
      <Proof />
      <Contact />
    </main>
  );
}
