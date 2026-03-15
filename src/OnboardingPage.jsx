import { useState, useEffect } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";

const STEPS = [
  {
    id: "ollama",
    title: "Install Ollama",
    desc: "Ollama runs your AI model locally. Download and install it for your OS.",
    check: async () => {
      try {
        const res = await fetch("http://localhost:11434/api/tags", { signal: AbortSignal.timeout(2000) });
        return res.ok;
      } catch { return false; }
    },
    action: { label: "Download Ollama", url: "https://ollama.ai/download" },
    hint: "After installing, run: ollama serve",
  },
  {
    id: "model",
    title: "Pull the medical model",
    desc: "Pull your fine-tuned GGUF model into Ollama. This only needs to happen once.",
    check: async () => {
      try {
        const res = await fetch("http://localhost:11434/api/tags", { signal: AbortSignal.timeout(2000) });
        if (!res.ok) return false;
        const data = await res.json();
        return data.models?.some(m => m.name?.includes("doctor") || m.name?.includes("medical") || m.name?.includes("llama"));
      } catch { return false; }
    },
    command: "ollama run gguf_doctor_model_llama",
    hint: "This may take a few minutes on first run while the model loads into memory.",
  },
  {
    id: "embed",
    title: "Pull the embedding model",
    desc: "nomic-embed-text converts document text into vectors for semantic search.",
    check: async () => {
      try {
        const res = await fetch("http://localhost:11434/api/tags", { signal: AbortSignal.timeout(2000) });
        if (!res.ok) return false;
        const data = await res.json();
        return data.models?.some(m => m.name?.includes("nomic"));
      } catch { return false; }
    },
    command: "ollama pull nomic-embed-text",
    hint: "A small model (~274MB) used only for embeddings, not chat.",
  },
  {
    id: "services",
    title: "Start the backend services",
    desc: "Run the startup script to launch all 5 microservices.",
    check: async () => {
      try {
        const res = await fetch("/v1/health", { signal: AbortSignal.timeout(2000) });
        return res.ok;
      } catch { return false; }
    },
    command: "./run_local.ps1",
    hint: "On macOS/Linux: bash run_local.sh — starts the gateway, auth, orchestrator, and retrieval services.",
  },
  {
    id: "docs",
    title: "Upload medical documents",
    desc: "Add PDF medical textbooks or guidelines to build your knowledge base.",
    check: async () => {
      try {
        const token = localStorage.getItem("access_token");
        const res = await fetch("/v1/documents", { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(2000) });
        if (!res.ok) return false;
        const data = await res.json();
        return (data.documents?.length || 0) > 0;
      } catch { return false; }
    },
    hint: "You can skip this for now and add documents later from the Documents page.",
    skippable: true,
  },
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button onClick={copy} style={{
      background: "none", border: "none", cursor: "pointer",
      color: copied ? C.green : C.textMuted, fontSize: 11,
      fontFamily: "'DM Mono', monospace", display: "flex", alignItems: "center", gap: 4,
      transition: "color 0.2s",
    }}>
      <Icon name={copied ? "check" : "doc"} size={12} color={copied ? C.green : C.textMuted} />
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function OnboardingPage({ onComplete }) {
  const [stepStatuses, setStepStatuses] = useState(Object.fromEntries(STEPS.map(s => [s.id, "idle"])));
  const [checking, setChecking] = useState(false);

  const checkAll = async () => {
    setChecking(true);
    for (const step of STEPS) {
      setStepStatuses(s => ({ ...s, [step.id]: "checking" }));
      const ok = await step.check();
      setStepStatuses(s => ({ ...s, [step.id]: ok ? "done" : "idle" }));
    }
    setChecking(false);
  };

  useEffect(() => { checkAll(); }, []);

  const doneCount = Object.values(stepStatuses).filter(s => s === "done").length;
  const requiredDone = STEPS.filter(s => !s.skippable).every(s => stepStatuses[s.id] === "done");
  const progress = Math.round((doneCount / STEPS.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex" }}>
      {/* Left: progress panel */}
      <div style={{
        width: 280, background: C.bgSidebar, borderRight: `1px solid ${C.border}`,
        padding: "40px 28px", display: "flex", flexDirection: "column",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
          <div style={{ width: 28, height: 28, background: C.green, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" /></svg>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 15 }}>OpenHealth</span>
        </div>

        <div className="eyebrow" style={{ marginBottom: 16 }}>Setup progress</div>

        {/* Progress bar */}
        <div style={{ height: 3, background: C.border, borderRadius: 2, marginBottom: 8 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: C.green, borderRadius: 2, transition: "width 0.5s ease" }} />
        </div>
        <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 32, fontFamily: "'DM Mono', monospace" }}>
          {doneCount} / {STEPS.length} complete
        </div>

        {STEPS.map((step, i) => {
          const status = stepStatuses[step.id];
          return (
            <div key={step.id} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", flexShrink: 0, marginTop: 1,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: status === "done" ? C.green : status === "checking" ? C.greenGlow : C.bgCard,
                border: `1px solid ${status === "done" ? C.green : status === "checking" ? C.green : C.border}`,
                transition: "all 0.3s",
              }}>
                {status === "done" ? <Icon name="check" size={11} color="#000" /> :
                  status === "checking" ? <div style={{ width: 8, height: 8, border: `1.5px solid ${C.green}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> :
                    <span style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: C.textDim }}>{i + 1}</span>}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: status === "done" ? 500 : 300, color: status === "done" ? C.text : C.textMuted }}>{step.title}</div>
                {step.skippable && <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Mono', monospace" }}>optional</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: step detail */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 64px" }}>
        <div style={{ width: "100%", maxWidth: 560 }}>
          <div className="eyebrow" style={{ marginBottom: 16 }}>// getting started</div>
          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.15, marginBottom: 12 }}>
            Set up your<br /><span style={{ color: C.green, fontStyle: "italic" }}>local instance</span>
          </h1>
          <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 40, maxWidth: 440 }}>
            OpenHealth runs entirely on your machine. Complete these steps once and you're ready to go.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
            {STEPS.map((step) => {
              const status = stepStatuses[step.id];
              const done = status === "done";
              return (
                <div key={step.id} style={{
                  background: C.bgCard,
                  border: `1px solid ${done ? "rgba(34,197,94,0.3)" : C.border}`,
                  borderRadius: 12, padding: "18px 20px",
                  transition: "border-color 0.3s",
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 14, fontWeight: 500 }}>{step.title}</span>
                        {done && <span className="tag-green">done</span>}
                        {step.skippable && !done && <span style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Mono', monospace" }}>optional</span>}
                      </div>
                      <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5, marginBottom: step.command || step.action ? 12 : 0 }}>
                        {step.desc}
                      </p>

                      {step.command && (
                        <div style={{ background: C.bgCardHover, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <code style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: C.greenText }}>{step.command}</code>
                          <CopyButton text={step.command} />
                        </div>
                      )}

                      {step.action && (
                        <a href={step.action.url} target="_blank" rel="noreferrer" className="btn-ghost" style={{ fontSize: 12, padding: "7px 14px", display: "inline-flex" }}>
                          <Icon name="chevron_right" size={12} color={C.textMuted} /> {step.action.label}
                        </a>
                      )}

                      {step.hint && (
                        <p style={{ fontSize: 11, color: C.textDim, marginTop: 10, fontFamily: "'DM Mono', monospace", lineHeight: 1.6 }}>
                          {step.hint}
                        </p>
                      )}
                    </div>

                    <div style={{
                      width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? C.green : status === "checking" ? C.greenGlow : C.bgCardHover,
                      border: `1px solid ${done ? C.green : C.border}`,
                      transition: "all 0.3s",
                    }}>
                      {done ? <Icon name="check" size={13} color="#000" /> :
                        status === "checking" ? <div style={{ width: 10, height: 10, border: `1.5px solid ${C.green}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> :
                          <Icon name="clock" size={13} color={C.textDim} />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button onClick={checkAll} disabled={checking} className="btn-ghost" style={{ fontSize: 13 }}>
              <div style={checking ? { animation: "spin 0.7s linear infinite" } : {}}><Icon name="refresh" size={13} color={C.textMuted} /></div>
              {checking ? "Checking…" : "Re-check status"}
            </button>

            {requiredDone && (
              <button onClick={onComplete} className="btn-green" style={{ fontSize: 14, padding: "11px 24px", animation: "fadeUp 0.4s ease" }}>
                Enter OpenHealth <Icon name="chevron_right" size={14} color="#000" />
              </button>
            )}

            {!requiredDone && (
              <button onClick={onComplete} style={{
                background: "none", border: "none", cursor: "pointer",
                color: C.textDim, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
              }}>
                Skip for now →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
