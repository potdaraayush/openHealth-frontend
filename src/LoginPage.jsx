import { useState } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";
import { api } from "./useApi.js";

export default function LoginPage({ onLogin, onNavigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true); setError("");
    const { ok, data, error } = await api.post("/v1/auth/login", { email, password });
    setLoading(false);
    if (!ok) { setError(error || "Invalid credentials."); return; }
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
    onLogin?.();
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex" }}>
      {/* Left panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px" }}>
        <div style={{ width: "100%", maxWidth: 380, animation: "fadeUp 0.6s ease forwards" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
            <div style={{ width: 30, height: 30, background: C.green, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" /></svg>
            </div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16 }}>OpenHealth</span>
          </div>

          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2.2rem", fontWeight: 400, lineHeight: 1.15, marginBottom: 8 }}>
            Welcome back
          </h1>
          <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 36 }}>
            Sign in to your local instance
          </p>

          {error && (
            <div style={{ background: C.redGlow, border: `1px solid rgba(248,113,113,0.25)`, borderRadius: 8, padding: "10px 14px", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="alert" size={14} color={C.red} />
              <span style={{ fontSize: 13, color: C.red }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" autoComplete="email"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPw ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" autoComplete="current-password"
                  style={{ paddingRight: 42 }}
                />
                <button type="button" onClick={() => setShowPw(v => !v)} style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer", color: C.textMuted, display: "flex",
                }}>
                  <Icon name={showPw ? "eye_off" : "eye"} size={15} color={C.textMuted} />
                </button>
              </div>
            </div>

            <button type="submit" className="btn-green" disabled={loading} style={{ width: "100%", justifyContent: "center", marginTop: 6, padding: "12px" }}>
              {loading ? <><div className="spinner" style={{ borderTopColor: "#000" }} /> Signing in…</> : "Sign in"}
            </button>
          </form>

          <div style={{ height: 1, background: C.border, margin: "28px 0" }} />

          <p style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>
            Don't have an account?{" "}
            <button onClick={() => onNavigate("signup")} style={{ background: "none", border: "none", color: C.greenText, cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>
              Create one
            </button>
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: 420, background: C.bgCard, borderLeft: `1px solid ${C.border}`,
        display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 40px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: `linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`, backgroundSize: "40px 40px", opacity: 0.4, maskImage: "radial-gradient(ellipse at 50% 50%, black, transparent 80%)" }} />
        <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 300, height: 300, background: "radial-gradient(ellipse, rgba(34,197,94,0.08), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative" }}>
          <div className="eyebrow" style={{ marginBottom: 24 }}>// running locally</div>
          {[
            { icon: "lock", color: C.green, label: "Zero data leaves your machine", desc: "All inference happens on localhost" },
            { icon: "cpu", color: C.purple, label: "Fine-tuned medical model", desc: "Llama 3 8B · Q4_K_M quantized" },
            { icon: "doc", color: C.amber, label: "RAG-grounded answers", desc: "Every response cites its source" },
          ].map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 24 }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: `${f.color}15`, border: `1px solid ${f.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={f.icon} size={15} color={f.color} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{f.label}</div>
                <div style={{ fontSize: 12, color: C.textMuted }}>{f.desc}</div>
              </div>
            </div>
          ))}

          <div style={{ background: C.bgCardHover, border: `1px solid ${C.border}`, borderRadius: 8, padding: "12px 14px", marginTop: 8 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.textMuted, lineHeight: 1.8 }}>
              <span style={{ color: C.textDim }}>$ </span><span style={{ color: C.green }}>ollama</span> run openhealth<br />
              <span style={{ color: C.textDim }}>✓ model loaded · ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
