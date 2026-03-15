import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0a0c0a",
  bgCard: "#111411",
  bgCardHover: "#161a16",
  border: "#1e251e",
  borderHover: "#2d3a2d",
  green: "#22c55e",
  greenDim: "#16a34a",
  greenGlow: "rgba(34,197,94,0.12)",
  greenText: "#4ade80",
  text: "#f0faf0",
  textMuted: "#6b7f6b",
  textDim: "#3d4f3d",
  purple: "#a78bfa",
  amber: "#fbbf24",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,400&family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${COLORS.bg};
    color: ${COLORS.text};
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::selection { background: ${COLORS.greenGlow}; color: ${COLORS.greenText}; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(400px); }
  }
  @keyframes gridFade {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }

  .hero-animate { animation: fadeUp 0.8s ease forwards; }
  .hero-animate-2 { animation: fadeUp 0.8s 0.15s ease forwards; opacity: 0; }
  .hero-animate-3 { animation: fadeUp 0.8s 0.3s ease forwards; opacity: 0; }
  .hero-animate-4 { animation: fadeUp 0.8s 0.45s ease forwards; opacity: 0; }

  .nav-link {
    color: ${COLORS.textMuted};
    text-decoration: none;
    font-size: 13px;
    letter-spacing: 0.02em;
    transition: color 0.2s;
    font-weight: 400;
  }
  .nav-link:hover { color: ${COLORS.text}; }

  .btn-ghost {
    background: transparent;
    border: 1px solid ${COLORS.border};
    color: ${COLORS.textMuted};
    padding: 8px 18px;
    border-radius: 6px;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    font-weight: 400;
    letter-spacing: 0.01em;
  }
  .btn-ghost:hover { border-color: ${COLORS.borderHover}; color: ${COLORS.text}; }

  .btn-green {
    background: ${COLORS.green};
    border: none;
    color: #000;
    padding: 10px 22px;
    border-radius: 6px;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.01em;
  }
  .btn-green:hover { background: #16a34a; transform: translateY(-1px); }
  .btn-green:active { transform: translateY(0); }

  .btn-outline-green {
    background: transparent;
    border: 1px solid ${COLORS.green};
    color: ${COLORS.green};
    padding: 10px 22px;
    border-radius: 6px;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.01em;
  }
  .btn-outline-green:hover { background: ${COLORS.greenGlow}; transform: translateY(-1px); }

  .card {
    background: ${COLORS.bgCard};
    border: 1px solid ${COLORS.border};
    border-radius: 12px;
    transition: border-color 0.2s, background 0.2s;
  }
  .card:hover { border-color: ${COLORS.borderHover}; background: ${COLORS.bgCardHover}; }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 11px;
    font-family: 'DM Mono', monospace;
    font-weight: 400;
    letter-spacing: 0.03em;
  }

  .section-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: ${COLORS.green};
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .section-title {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 400;
    line-height: 1.15;
    letter-spacing: -0.01em;
    color: ${COLORS.text};
  }

  .chat-bubble-ai {
    background: ${COLORS.bgCard};
    border: 1px solid ${COLORS.border};
    border-radius: 12px 12px 12px 2px;
    padding: 12px 16px;
    font-size: 13px;
    line-height: 1.65;
    color: #c8d8c8;
    max-width: 420px;
    animation: fadeUp 0.4s ease forwards;
  }

  .chat-bubble-user {
    background: ${COLORS.greenGlow};
    border: 1px solid rgba(34,197,94,0.2);
    border-radius: 12px 12px 2px 12px;
    padding: 10px 14px;
    font-size: 13px;
    color: ${COLORS.greenText};
    max-width: 320px;
    margin-left: auto;
    animation: fadeUp 0.4s ease forwards;
  }

  .arch-service {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: ${COLORS.bgCard};
    border: 1px solid ${COLORS.border};
    border-radius: 8px;
    transition: border-color 0.2s;
  }
  .arch-service:hover { border-color: ${COLORS.borderHover}; }

  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(${COLORS.border} 1px, transparent 1px),
      linear-gradient(90deg, ${COLORS.border} 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 80%);
    opacity: 0.4;
    animation: gridFade 1s ease forwards;
  }

  .glow-green {
    position: absolute;
    width: 600px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(34,197,94,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .typing-cursor {
    display: inline-block;
    width: 2px;
    height: 14px;
    background: ${COLORS.green};
    margin-left: 2px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }

  .cite-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: rgba(34,197,94,0.08);
    border: 1px solid rgba(34,197,94,0.2);
    color: ${COLORS.greenText};
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-family: 'DM Mono', monospace;
    margin-top: 8px;
    margin-right: 4px;
  }

  .step-connector {
    width: 1px;
    height: 32px;
    background: linear-gradient(to bottom, ${COLORS.border}, transparent);
    margin: 0 auto;
  }

  .persona-card {
    background: ${COLORS.bgCard};
    border: 1px solid ${COLORS.border};
    border-radius: 12px;
    padding: 28px;
    transition: all 0.25s;
    cursor: default;
  }
  .persona-card:hover {
    border-color: ${COLORS.green};
    background: ${COLORS.bgCardHover};
    transform: translateY(-2px);
  }

  .stack-pill {
    padding: 6px 14px;
    border: 1px solid ${COLORS.border};
    border-radius: 99px;
    font-size: 12px;
    font-family: 'DM Mono', monospace;
    color: ${COLORS.textMuted};
    transition: all 0.2s;
    background: ${COLORS.bgCard};
  }
  .stack-pill:hover {
    border-color: ${COLORS.green};
    color: ${COLORS.greenText};
    background: ${COLORS.greenGlow};
  }

  .divider {
    height: 1px;
    background: linear-gradient(to right, transparent, ${COLORS.border}, transparent);
    margin: 0;
  }

  input[type=text] {
    background: ${COLORS.bgCard};
    border: 1px solid ${COLORS.border};
    border-radius: 8px;
    color: ${COLORS.text};
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    padding: 12px 16px;
    outline: none;
    transition: border-color 0.2s;
  }
  input[type=text]:focus { border-color: ${COLORS.green}; }
  input[type=text]::placeholder { color: ${COLORS.textDim}; }
`;

// ── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    lock: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="7" width="10" height="8" rx="1.5"/><path d="M5 7V5a3 3 0 016 0v2"/></svg>,
    cpu: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><rect x="4" y="4" width="8" height="8" rx="1"/><path d="M6 4V2M10 4V2M6 14v-2M10 14v-2M4 6H2M4 10H2M14 6h-2M14 10h-2"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><circle cx="6.5" cy="6.5" r="4"/><path d="M11 11l2.5 2.5" strokeLinecap="round"/></svg>,
    brain: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><path d="M8 2C5.8 2 4 3.8 4 6c0 .8.2 1.5.6 2.1C3.7 8.6 3 9.7 3 11c0 1.7 1.3 3 3 3h4c1.7 0 3-1.3 3-3 0-1.3-.7-2.4-1.6-2.9.4-.6.6-1.3.6-2.1 0-2.2-1.8-4-4-4z"/></svg>,
    doc: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="1" width="10" height="14" rx="1.5"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3"/></svg>,
    dollar: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><path d="M8 1v14M5 4.5C5 3.1 6.3 2 8 2s3 1.1 3 2.5S9.7 7 8 7s-3 1.1-3 2.5S6.3 12 8 12s3-1.1 3-2.5" strokeLinecap="round"/></svg>,
    server: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><rect x="2" y="3" width="12" height="4" rx="1"/><rect x="2" y="9" width="12" height="4" rx="1"/><circle cx="12" cy="5" r="0.5" fill={color}/><circle cx="12" cy="11" r="0.5" fill={color}/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    github: <svg width={size} height={size} viewBox="0 0 16 16" fill={color}><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 8l3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    arrow_down: <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="1.5"><path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  };
  return icons[name] || null;
};

// ── Chat Demo ────────────────────────────────────────────────────────────────
const CHAT_SEQUENCE = [
  { role: "user", text: "What are common causes of a persistent low-grade fever?", delay: 0 },
  { role: "thinking", delay: 800 },
  { role: "ai", text: "A persistent low-grade fever (37.5–38.3°C) commonly stems from chronic infections like tuberculosis or endocarditis, autoimmune conditions such as lupus or rheumatoid arthritis, or certain malignancies. Medication reactions and inflammatory bowel disease are also frequent culprits.", delay: 2000, cites: ["Harrison's Internal Medicine p.142", "MSD Manual p.89"] },
];

function ChatDemo() {
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    const timers = [];
    CHAT_SEQUENCE.forEach((msg, i) => {
      const t = setTimeout(() => {
        if (msg.role === "thinking") { setTyping(true); return; }
        setTyping(false);
        setStep(i + 1);
      }, msg.delay + (i > 0 ? 500 : 0));
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [step, typing]);

  return (
    <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden", maxWidth: 520, margin: "0 auto" }}>
      <div style={{ padding: "10px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.green, animation: "pulse-dot 2s ease infinite" }} />
        <span style={{ fontSize: 12, color: COLORS.textMuted, fontFamily: "'DM Mono', monospace" }}>openhealth — model running locally</span>
      </div>
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 12, minHeight: 200 }}>
        {CHAT_SEQUENCE.slice(0, step).map((msg, i) => (
          msg.role === "user" ? (
            <div key={i} className="chat-bubble-user">{msg.text}</div>
          ) : msg.role === "ai" ? (
            <div key={i} style={{ display: "flex", gap: 10 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(167,139,250,0.15)", border: `1px solid rgba(167,139,250,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={COLORS.purple} strokeWidth="1.5"><path d="M6 1C3.8 1 2 2.8 2 5c0 1.5 1 3 2.5 3.5L6 11l1.5-2.5C9 8 10 6.5 10 5c0-2.2-1.8-4-4-4z"/></svg>
              </div>
              <div>
                <div className="chat-bubble-ai">{msg.text}
                  <div style={{ marginTop: 10 }}>
                    {msg.cites.map((c, ci) => <span key={ci} className="cite-chip"><Icon name="doc" size={10} color={COLORS.greenText} /> {c}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ) : null
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(167,139,250,0.15)", border: `1px solid rgba(167,139,250,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={COLORS.purple} strokeWidth="1.5"><path d="M6 1C3.8 1 2 2.8 2 5c0 1.5 1 3 2.5 3.5L6 11l1.5-2.5C9 8 10 6.5 10 5c0-2.2-1.8-4-4-4z"/></svg>
            </div>
            <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: "12px 12px 12px 2px", padding: "12px 16px", display: "flex", gap: 5, alignItems: "center" }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.textDim, animation: `pulse-dot 1.2s ${d}s ease infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10 }}>
        <input type="text" placeholder="Ask a health question..." style={{ flex: 1 }} readOnly />
        <button className="btn-green" style={{ padding: "10px 14px", borderRadius: 8, display: "flex", alignItems: "center" }}>
          <Icon name="arrow" size={14} color="#000" />
        </button>
      </div>
    </div>
  );
}

// ── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon, iconColor, iconBg, title, desc }) {
  return (
    <div className="card" style={{ padding: "24px 28px" }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
        <Icon name={icon} size={17} color={iconColor} />
      </div>
      <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 15, marginBottom: 8, color: COLORS.text }}>{title}</h3>
      <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

// ── Architecture ──────────────────────────────────────────────────────────────
const SERVICES = [
  { name: "Frontend", port: ":3000", dot: COLORS.green, desc: "Flask · HTML/JS" },
  { name: "API Gateway", port: ":5000", dot: COLORS.purple, desc: "JWT auth · rate limiting · routing" },
  { name: "Auth Service", port: ":5001", dot: COLORS.green, desc: "bcrypt · access + refresh tokens" },
  { name: "Chat Orchestrator", port: ":5002", dot: COLORS.amber, desc: "prompt assembly · history · Ollama" },
  { name: "Retrieval Service", port: ":5003", dot: COLORS.purple, desc: "vector + BM25 · RRF fusion" },
];
const STORES = [
  { name: "PostgreSQL", label: "Primary DB", desc: "users · sessions · messages" },
  { name: "Redis", label: "Cache", desc: "JWT JTIs · message cache" },
  { name: "ChromaDB", label: "Vector DB", desc: "embeddings · doc chunks" },
  { name: "S3", label: "Object store", desc: "raw medical PDFs" },
];
const AI_STACK = [
  { name: "Ollama", label: "LLM runtime", desc: "localhost:11434" },
  { name: "Llama 3 8B", label: "Chat model", desc: "medical fine-tune · Q4_K_M" },
  { name: "nomic-embed", label: "Embeddings", desc: "768-dim vectors" },
  { name: "LangChain", label: "Orchestration", desc: "prompt chains · Ollama wrapper" },
];

function SmallBox({ name, label, desc }) {
  return (
    <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 14px" }}>
      <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'DM Mono', monospace", marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>{name}</div>
      <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{desc}</div>
    </div>
  );
}

// ── Code Block ────────────────────────────────────────────────────────────────
function CodeBlock() {
  const lines = [
    { num: "01", parts: [{ t: "# clone the repo", c: COLORS.textDim }] },
    { num: "02", parts: [{ t: "git clone ", c: COLORS.green }, { t: "https://github.com/you/openhealth", c: COLORS.textMuted }] },
    { num: "03", parts: [{ t: "cd ", c: COLORS.green }, { t: "openhealth", c: COLORS.text }] },
    { num: "04", parts: [] },
    { num: "05", parts: [{ t: "# configure environment", c: COLORS.textDim }] },
    { num: "06", parts: [{ t: "cp ", c: COLORS.green }, { t: ".env.example .env", c: COLORS.text }] },
    { num: "07", parts: [] },
    { num: "08", parts: [{ t: "# start all 5 services", c: COLORS.textDim }] },
    { num: "09", parts: [{ t: "./run_local.ps1", c: COLORS.green }] },
  ];
  return (
    <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "20px 24px", fontFamily: "'DM Mono', monospace", fontSize: 13, lineHeight: 2, textAlign: "left", maxWidth: 480, margin: "0 auto" }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: "flex", gap: 20 }}>
          <span style={{ color: COLORS.textDim, userSelect: "none", minWidth: 20 }}>{l.num}</span>
          <span>{l.parts.map((p, j) => <span key={j} style={{ color: p.c }}>{p.t}</span>)}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 48px", borderBottom: `1px solid ${COLORS.border}`, position: "sticky", top: 0, background: "rgba(10,12,10,0.92)", backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, background: COLORS.green, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><path d="M7 1a6 6 0 100 12A6 6 0 007 1z"/><path d="M7 4v3l2 2"/></svg>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 15, letterSpacing: "-0.01em" }}>OpenHealth</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {["How it works", "Features", "Architecture", "Docs"].map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost">Sign in</button>
          <button className="btn-green">Get started</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", padding: "100px 48px 80px", textAlign: "center", overflow: "hidden" }}>
        <div className="grid-bg" />
        <div className="glow-green" style={{ top: 0, left: "50%", transform: "translateX(-50%)" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-animate" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px", borderRadius: 6, border: `1px solid rgba(34,197,94,0.25)`, background: "rgba(34,197,94,0.06)", marginBottom: 28 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.green, animation: "pulse-dot 2s ease infinite" }} />
            <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: COLORS.greenText }}>100% local — zero data leaves your machine</span>
          </div>

          <h1 className="hero-animate-2" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 24, maxWidth: 760, margin: "0 auto 24px" }}>
            Your private AI<br />
            <span style={{ color: COLORS.green, fontStyle: "italic" }}>health assistant</span>
          </h1>

          <p className="hero-animate-3" style={{ fontSize: 16, color: COLORS.textMuted, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Ask medical questions. Get answers grounded in real documents. Runs entirely on your own hardware — no API keys, no subscriptions, no data leaks.
          </p>

          <div className="hero-animate-4" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 64 }}>
            <button className="btn-green" style={{ padding: "12px 28px", fontSize: 14 }}>Run locally</button>
            <button className="btn-ghost" style={{ padding: "12px 24px", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="github" size={16} color={COLORS.textMuted} /> View on GitHub
            </button>
          </div>

          <div style={{ animation: "fadeUp 0.8s 0.6s ease forwards", opacity: 0 }}>
            <ChatDemo />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{ borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "center" }}>
        {[
          { val: "Zero", label: "data sent externally" },
          { val: "$0/mo", label: "after setup, forever" },
          { val: "RAG", label: "every answer cited" },
          { val: "5", label: "independent services" },
        ].map((item, i) => (
          <div key={i} style={{ flex: 1, maxWidth: 240, padding: "24px 20px", textAlign: "center", borderRight: i < 3 ? `1px solid ${COLORS.border}` : "none" }}>
            <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, color: COLORS.green, lineHeight: 1 }}>{item.val}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <section style={{ padding: "96px 48px", maxWidth: 900, margin: "0 auto" }}>
        <div className="section-eyebrow">// how it works</div>
        <h2 className="section-title" style={{ marginBottom: 16 }}>Three steps. All on your machine.</h2>
        <p style={{ color: COLORS.textMuted, fontSize: 15, marginBottom: 60, maxWidth: 480 }}>No model calls leave your device. Documents, embeddings, inference — everything runs locally through Ollama.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
          {[
            { num: "01", icon: "doc", iconBg: "rgba(34,197,94,0.1)", iconColor: COLORS.green, title: "Ask a question", body: "Type any health question into the chat. Your message is processed locally — it never touches an external server or third-party API." },
            { num: "02", icon: "search", iconBg: "rgba(167,139,250,0.1)", iconColor: COLORS.purple, title: "Docs retrieved", body: "Hybrid search combines vector similarity and BM25 keyword matching. Reciprocal Rank Fusion surfaces the most relevant passages from your local corpus." },
            { num: "03", icon: "doc", iconBg: "rgba(34,197,94,0.1)", iconColor: COLORS.green, title: "Cited answer", body: "Your fine-tuned Llama model generates a grounded response and appends the exact document page it relied on — so you can verify it yourself." },
          ].map((s, i) => (
            <div key={i} style={{ padding: "32px 28px", borderRight: i < 2 ? `1px solid ${COLORS.border}` : "none" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: COLORS.green, marginBottom: 20 }}>{s.num}</div>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: s.iconBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon name={s.icon} size={16} color={s.iconColor} />
              </div>
              <h3 style={{ fontWeight: 500, fontSize: 15, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.65 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FEATURES */}
      <section style={{ padding: "96px 48px", background: COLORS.bgCard }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="section-eyebrow">// features</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Built for privacy.<br />Built for accuracy.</h2>
          <p style={{ color: COLORS.textMuted, fontSize: 15, marginBottom: 52, maxWidth: 460 }}>Everything you'd expect from a production health assistant — without surrendering your data.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
            <FeatureCard icon="lock" iconColor={COLORS.green} iconBg="rgba(34,197,94,0.1)" title="Private by default" desc="No data ever leaves your machine. No telemetry, no cloud sync, no third-party APIs receiving your health queries." />
            <FeatureCard icon="cpu" iconColor={COLORS.purple} iconBg="rgba(167,139,250,0.1)" title="Runs on Ollama" desc="Powered by a fine-tuned Llama 3 8B model, quantized to 4-bit. Runs on consumer hardware — no GPU required." />
            <FeatureCard icon="search" iconColor={COLORS.green} iconBg="rgba(34,197,94,0.1)" title="Hybrid RAG search" desc="Combines vector (semantic) and BM25 (keyword) search with Reciprocal Rank Fusion — consistently surfaces the right chunks." />
            <FeatureCard icon="brain" iconColor={COLORS.purple} iconBg="rgba(167,139,250,0.1)" title="Medical fine-tune" desc="The base model was fine-tuned on real medical conversation data, making it fluent in clinical language and reasoning." />
            <FeatureCard icon="doc" iconColor={COLORS.green} iconBg="rgba(34,197,94,0.1)" title="Citation-backed answers" desc="Every response includes source citations — document name and page number — so you can verify the underlying text yourself." />
            <FeatureCard icon="dollar" iconColor={COLORS.amber} iconBg="rgba(251,191,36,0.1)" title="Zero API costs" desc="No OpenAI, no Anthropic, no subscription tiers. After setup, OpenHealth runs indefinitely at zero marginal cost." />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ARCHITECTURE */}
      <section style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="section-eyebrow">// architecture</div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Five independent services</h2>
          <p style={{ color: COLORS.textMuted, fontSize: 15, marginBottom: 52, maxWidth: 500 }}>Each component can fail, scale, or be replaced independently. If the AI is slow, login still works instantly.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr 1fr", gap: 20, alignItems: "start" }}>
            {/* Left: Data stores */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: COLORS.textDim, marginBottom: 10, paddingLeft: 2 }}>data stores</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {STORES.map(s => <SmallBox key={s.name} {...s} />)}
              </div>
            </div>

            {/* Center: Services */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: COLORS.textDim, marginBottom: 10, paddingLeft: 2 }}>services</div>
              <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                {SERVICES.map((s, i) => (
                  <div key={s.name}>
                    <div className="arch-service">
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: COLORS.textMuted }}>{s.desc}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: COLORS.textDim }}>{s.port}</div>
                    </div>
                    {i < SERVICES.length - 1 && (
                      <div style={{ display: "flex", justifyContent: "center", padding: "2px 0" }}>
                        <Icon name="arrow_down" size={12} color={COLORS.textDim} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: AI stack */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: COLORS.textDim, marginBottom: 10, paddingLeft: 2 }}>ai stack</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {AI_STACK.map(s => <SmallBox key={s.name} {...s} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FOR WHO */}
      <section style={{ padding: "96px 48px", background: COLORS.bgCard }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="section-eyebrow">// who it's for</div>
          <h2 className="section-title" style={{ marginBottom: 52 }}>Built for people who<br /><span style={{ fontStyle: "italic", color: COLORS.green }}>care about their data</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { emoji: "💻", title: "Developers", body: "Explore a real microservice AI system. Fork it, extend it, swap the model, add your own document corpus." },
              { emoji: "🔬", title: "Researchers", body: "Index your own medical literature and query it with a fine-tuned model — no cloud account or billing required." },
              { emoji: "🛡️", title: "Privacy advocates", body: "Health queries are among the most sensitive data you generate. Keep them entirely on your own hardware." },
              { emoji: "🩺", title: "Health-curious", body: "Get medically-grounded answers without handing your symptoms to a corporation's data pipeline." },
            ].map(p => (
              <div key={p.title} className="persona-card">
                <div style={{ fontSize: 28, marginBottom: 16 }}>{p.emoji}</div>
                <h3 style={{ fontWeight: 500, fontSize: 15, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.65 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* TECH STACK */}
      <section style={{ padding: "80px 48px", textAlign: "center" }}>
        <div className="section-eyebrow">// open source, all the way down</div>
        <h2 className="section-title" style={{ marginBottom: 40, fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>Built on tools you already trust</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 640, margin: "0 auto" }}>
          {["Llama 3 8B", "Ollama", "LangChain", "ChromaDB", "nomic-embed-text", "PostgreSQL", "Redis", "Flask", "Celery", "BM25 + RRF", "bcrypt", "JWT", "GGUF Q4_K_M"].map(t => (
            <span key={t} className="stack-pill">{t}</span>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section style={{ padding: "100px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div className="glow-green" style={{ bottom: -100, left: "50%", transform: "translateX(-50%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="section-eyebrow">// get started</div>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 16 }}>
            Own your<br /><span style={{ color: COLORS.green, fontStyle: "italic" }}>health data</span>
          </h2>
          <p style={{ color: COLORS.textMuted, fontSize: 15, marginBottom: 40, maxWidth: 380, margin: "0 auto 40px" }}>Three commands to get running. Everything else stays on your machine — permanently.</p>
          <CodeBlock />
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
            <button className="btn-green" style={{ padding: "12px 28px", fontSize: 14 }}>Read the docs</button>
            <button className="btn-ghost" style={{ padding: "12px 24px", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="github" size={16} color={COLORS.textMuted} /> Star on GitHub
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: "24px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, background: COLORS.green, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><circle cx="7" cy="7" r="5"/><path d="M7 4v3l2 2"/></svg>
          </div>
          <span style={{ fontWeight: 500, fontSize: 14 }}>OpenHealth</span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Docs", "GitHub", "MIT License"].map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
        </div>
        <div style={{ fontSize: 12, color: COLORS.textDim }}>Not a substitute for professional medical advice.</div>
      </footer>
    </>
  );
}
