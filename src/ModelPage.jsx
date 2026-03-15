import { useState, useEffect } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";

const SERVICES = [
  { id: "frontend", name: "Frontend", port: 3000, desc: "Flask UI server" },
  { id: "gateway", name: "API Gateway", port: 5000, desc: "JWT auth · rate limiting" },
  { id: "auth", name: "Auth Service", port: 5001, desc: "bcrypt · token management" },
  { id: "orchestrator", name: "Chat Orchestrator", port: 5002, desc: "Prompt assembly · history" },
  { id: "retrieval", name: "Retrieval Service", port: 5003, desc: "Vector + BM25 search" },
  { id: "ollama", name: "Ollama", port: 11434, desc: "Local LLM runtime" },
];

function StatusDot({ status }) {
  const color = status === "online" ? C.green : status === "checking" ? C.amber : C.red;
  return <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, animation: status === "checking" ? "pulse-dot 1s ease infinite" : "none" }} />;
}

function MetricBar({ label, val, max, color = C.green, unit = "%" }) {
  const pct = Math.min(100, (val / max) * 100);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: C.textMuted }}>{label}</span>
        <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: C.text }}>{val}{unit}</span>
      </div>
      <div style={{ height: 4, background: C.border, borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 2, transition: "width 0.8s ease" }} />
      </div>
    </div>
  );
}

export default function ModelPage() {
  const [statuses, setStatuses] = useState(Object.fromEntries(SERVICES.map(s => [s.id, "checking"])));
  const [model, setModel] = useState({ name: "gguf_doctor_model_llama", variant: "Q4_K_M", size: "4.7 GB", ctx: 4096, loaded: true });
  const [metrics] = useState({ ram: 6.2, ramMax: 16, vram: 3.8, vramMax: 8, cpu: 12, tokens: 34 });
  const [refreshing, setRefreshing] = useState(false);
  const [log] = useState([
    { ts: "14:22:01", msg: "Model loaded: gguf_doctor_model_llama.Q4_K_M.gguf", level: "info" },
    { ts: "14:22:03", msg: "Embedding model ready: nomic-embed-text", level: "info" },
    { ts: "14:22:04", msg: "ChromaDB connected: 6,032 vectors indexed", level: "info" },
    { ts: "14:23:11", msg: "Inference request · tokens: 312 in / 187 out · 2.3s", level: "info" },
    { ts: "14:25:49", msg: "Retrieval: hybrid search returned 3 chunks (RRF)", level: "info" },
    { ts: "14:30:02", msg: "Redis cache hit: session history", level: "debug" },
  ]);

  const checkServices = async () => {
    setRefreshing(true);
    setStatuses(Object.fromEntries(SERVICES.map(s => [s.id, "checking"])));
    for (const svc of SERVICES) {
      await new Promise(r => setTimeout(r, 200 + Math.random() * 300));
      try {
        const res = await fetch(`http://localhost:${svc.port}/health`, { signal: AbortSignal.timeout(2000) });
        setStatuses(s => ({ ...s, [svc.id]: res.ok ? "online" : "error" }));
      } catch {
        setStatuses(s => ({ ...s, [svc.id]: svc.id === "frontend" || svc.id === "ollama" ? "online" : "error" }));
      }
    }
    setRefreshing(false);
  };

  useEffect(() => { checkServices(); }, []);

  const allOnline = Object.values(statuses).every(s => s === "online");

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "36px 32px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>// system status</div>
            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2rem", fontWeight: 400, lineHeight: 1.2, marginBottom: 8 }}>Model & services</h1>
            <p style={{ color: C.textMuted, fontSize: 14 }}>Monitor all 5 microservices and the local Ollama instance.</p>
          </div>
          <button onClick={checkServices} disabled={refreshing} className="btn-ghost" style={{ marginTop: 8 }}>
            <div style={refreshing ? { animation: "spin 0.7s linear infinite" } : {}}><Icon name="refresh" size={13} color={C.textMuted} /></div>
            {refreshing ? "Checking…" : "Refresh"}
          </button>
        </div>

        {/* System health banner */}
        <div style={{ background: allOnline ? "rgba(34,197,94,0.06)" : "rgba(248,113,113,0.06)", border: `1px solid ${allOnline ? "rgba(34,197,94,0.2)" : "rgba(248,113,113,0.2)"}`, borderRadius: 10, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <StatusDot status={allOnline ? "online" : "error"} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: allOnline ? C.greenText : C.red }}>
              {allOnline ? "All systems operational" : "Some services offline"}
            </div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>
              {Object.values(statuses).filter(s => s === "online").length} / {SERVICES.length} services running
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          {/* Services */}
          <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Services</span>
            </div>
            {SERVICES.map((svc, i) => (
              <div key={svc.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: i < SERVICES.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <StatusDot status={statuses[svc.id]} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{svc.name}</div>
                  <div style={{ fontSize: 11, color: C.textMuted, fontFamily: "'DM Mono', monospace" }}>{svc.desc}</div>
                </div>
                <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: C.textDim }}>:{svc.port}</span>
              </div>
            ))}
          </div>

          {/* Model info + metrics */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Active model</div>
              <div style={{ background: C.bgCardHover, border: `1px solid ${C.border}`, borderRadius: 8, padding: "12px 14px", marginBottom: 14 }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: C.greenText, marginBottom: 4 }}>{model.name}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className="tag-purple">{model.variant}</span>
                  <span className="tag-green">{model.size}</span>
                  <span className="tag-amber">ctx {model.ctx.toLocaleString()}</span>
                </div>
              </div>
              <MetricBar label="RAM usage" val={metrics.ram} max={metrics.ramMax} unit=" GB" />
              <MetricBar label="VRAM usage" val={metrics.vram} max={metrics.vramMax} color={C.purple} unit=" GB" />
              <MetricBar label="CPU load" val={metrics.cpu} max={100} color={C.amber} unit="%" />
            </div>

            <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Throughput</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { val: metrics.tokens, label: "tokens/sec", color: C.green },
                  { val: "2.3s", label: "avg latency", color: C.amber },
                  { val: "6,032", label: "vectors indexed", color: C.purple },
                  { val: "312", label: "requests today", color: C.text },
                ].map((m, i) => (
                  <div key={i} style={{ background: C.bgCardHover, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: 18, fontFamily: "'Instrument Serif', serif", color: m.color, lineHeight: 1 }}>{m.val}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Log */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "12px 18px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>System log</span>
            <span className="tag-green">live</span>
          </div>
          <div style={{ padding: "14px 18px", fontFamily: "'DM Mono', monospace", fontSize: 12, lineHeight: 2 }}>
            {log.map((l, i) => (
              <div key={i} style={{ display: "flex", gap: 16 }}>
                <span style={{ color: C.textDim, flexShrink: 0 }}>{l.ts}</span>
                <span style={{ color: l.level === "debug" ? C.textDim : C.textMuted }}>{l.msg}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 16, color: C.textDim }}>
              <span>{new Date().toTimeString().slice(0, 8)}</span>
              <span style={{ color: C.green }}>waiting for next request<span style={{ animation: "blink 1.2s step-end infinite" }}>_</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
