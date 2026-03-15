import { useState } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";
import { api } from "./useApi.js";

export default function SignupPage({ onSignup, onNavigate }) {
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", C.red, C.amber, C.amber, C.green][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (form.password !== form.confirm) { setError("Passwords don't match."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true); setError("");
    const { ok, error } = await api.post("/v1/auth/signup", { email: form.email, password: form.password });
    setLoading(false);
    if (!ok) { setError(error || "Signup failed."); return; }
    setSuccess(true);
    setTimeout(() => onNavigate("login"), 2000);
  };

  if (success) return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", animation: "fadeUp 0.5s ease forwards" }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(34,197,94,0.12)", border: `1px solid rgba(34,197,94,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <Icon name="check" size={24} color={C.green} />
        </div>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.8rem", fontWeight: 400, marginBottom: 8 }}>Account created</h2>
        <p style={{ color: C.textMuted, fontSize: 14 }}>Redirecting to sign in…</p>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 420, animation: "fadeUp 0.6s ease forwards" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
          <div style={{ width: 30, height: 30, background: C.green, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" /></svg>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16 }}>OpenHealth</span>
        </div>

        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2.2rem", fontWeight: 400, lineHeight: 1.15, marginBottom: 8 }}>Create account</h1>
        <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 36 }}>Your data stays entirely on this machine</p>

        {error && (
          <div style={{ background: C.redGlow, border: `1px solid rgba(248,113,113,0.25)`, borderRadius: 8, padding: "10px 14px", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="alert" size={14} color={C.red} />
            <span style={{ fontSize: 13, color: C.red }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>email</label>
            <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>password</label>
            <div style={{ position: "relative" }}>
              <input type={showPw ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="Min. 8 characters" style={{ paddingRight: 42 }} />
              <button type="button" onClick={() => setShowPw(v => !v)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", display: "flex" }}>
                <Icon name={showPw ? "eye_off" : "eye"} size={15} color={C.textMuted} />
              </button>
            </div>
            {form.password && (
              <div style={{ marginTop: 8 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} style={{ height: 3, flex: 1, borderRadius: 2, background: i <= strength ? strengthColor : C.border, transition: "background 0.3s" }} />
                  ))}
                </div>
                <span style={{ fontSize: 11, color: strengthColor, fontFamily: "'DM Mono', monospace" }}>{strengthLabel}</span>
              </div>
            )}
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: C.textMuted, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>confirm password</label>
            <input type={showPw ? "text" : "password"} value={form.confirm} onChange={set("confirm")} placeholder="Repeat password"
              style={{ borderColor: form.confirm && form.confirm !== form.password ? C.red : undefined }}
            />
          </div>

          <button type="submit" className="btn-green" disabled={loading} style={{ width: "100%", justifyContent: "center", marginTop: 6, padding: "12px" }}>
            {loading ? <><div className="spinner" style={{ borderTopColor: "#000" }} /> Creating account…</> : "Create account"}
          </button>
        </form>

        <div style={{ height: 1, background: C.border, margin: "28px 0" }} />
        <p style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>
          Already have an account?{" "}
          <button onClick={() => onNavigate("login")} style={{ background: "none", border: "none", color: C.greenText, cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
