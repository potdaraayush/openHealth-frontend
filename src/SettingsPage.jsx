import { useState } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";
import { api } from "./useApi.js";

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 13, fontWeight: 500, color: C.textMuted, fontFamily: "'DM Mono', monospace", marginBottom: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>{title}</h2>
      <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

function Row({ label, desc, children, last }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: last ? "none" : `1px solid ${C.border}`, gap: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 400, marginBottom: desc ? 3 : 0 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{desc}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} style={{
      width: 40, height: 22, borderRadius: 99, border: "none", cursor: "pointer",
      background: value ? C.green : C.border, position: "relative", transition: "background 0.2s",
    }}>
      <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: value ? 21 : 3, transition: "left 0.2s" }} />
    </button>
  );
}

export default function SettingsPage({ onNavigate, onLogout }) {
  const [profile, setProfile] = useState({ email: "user@local", name: "Local User" });
  const [model, setModel] = useState({ url: "http://localhost:11434", model: "gguf_doctor_model_llama", embed: "nomic-embed-text", topK: 3, temp: 0.7, ctxLen: 4096 });
  const [prefs, setPrefs] = useState({ citations: true, history: true, streamResponse: true, debugMode: false });
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [saved, setSaved] = useState("");

  const save = async (section) => {
    if (section === "profile") {
      await api.put("/v1/auth/profile", { name: profile.name, email: profile.email });
    }
    if (section === "pw") {
      if (!pw.current || !pw.next) return;
      await api.post("/v1/auth/password", { current_password: pw.current, new_password: pw.next });
      setPw({ current: "", next: "", confirm: "" });
    }
    if (section === "model") {
      await api.put("/v1/settings/model", model);
    }
    setSaved(section);
    setTimeout(() => setSaved(""), 2000);
  };

  const setPref = (k) => (v) => setPrefs(p => ({ ...p, [k]: v }));
  const setModelField = (k) => (e) => setModel(m => ({ ...m, [k]: e.target.value }));

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "36px 32px" }}>
        <div style={{ marginBottom: 36 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// configuration</div>
          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2rem", fontWeight: 400, lineHeight: 1.2 }}>Settings</h1>
        </div>

        {/* Profile */}
        <Section title="Profile">
          <Row label="Display name" desc="Used in the UI only — not sent anywhere.">
            <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} style={{ width: 200 }} />
          </Row>
          <Row label="Email" desc="Your local account email." last>
            <input value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} style={{ width: 200 }} />
          </Row>
          <div style={{ padding: "12px 20px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button onClick={() => save("profile")} className="btn-green" style={{ fontSize: 13, padding: "8px 16px" }}>
              {saved === "profile" ? <><Icon name="check" size={13} color="#000" /> Saved</> : "Save changes"}
            </button>
          </div>
        </Section>

        {/* Password */}
        <Section title="Password">
          <Row label="Current password">
            <input type="password" value={pw.current} onChange={e => setPw(p => ({ ...p, current: e.target.value }))} placeholder="••••••••" style={{ width: 200 }} />
          </Row>
          <Row label="New password">
            <input type="password" value={pw.next} onChange={e => setPw(p => ({ ...p, next: e.target.value }))} placeholder="Min. 8 characters" style={{ width: 200 }} />
          </Row>
          <Row label="Confirm new password" last>
            <input type="password" value={pw.confirm} onChange={e => setPw(p => ({ ...p, confirm: e.target.value }))} placeholder="Repeat new password" style={{ width: 200 }} />
          </Row>
          <div style={{ padding: "12px 20px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => save("pw")} className="btn-green" style={{ fontSize: 13, padding: "8px 16px" }}>
              {saved === "pw" ? <><Icon name="check" size={13} color="#000" /> Updated</> : "Update password"}
            </button>
          </div>
        </Section>

        {/* Model */}
        <Section title="Model configuration">
          <Row label="Ollama URL" desc="Base URL for your local Ollama instance.">
            <input value={model.url} onChange={setModelField("url")} style={{ width: 220, fontFamily: "'DM Mono', monospace", fontSize: 13 }} />
          </Row>
          <Row label="Chat model" desc="The GGUF model name loaded in Ollama.">
            <input value={model.model} onChange={setModelField("model")} style={{ width: 220, fontFamily: "'DM Mono', monospace", fontSize: 12 }} />
          </Row>
          <Row label="Embedding model" desc="Used for document and query embedding.">
            <input value={model.embed} onChange={setModelField("embed")} style={{ width: 220, fontFamily: "'DM Mono', monospace", fontSize: 13 }} />
          </Row>
          <Row label="Top-K retrieval" desc="Number of document chunks retrieved per query.">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min="1" max="10" value={model.topK} onChange={e => setModel(m => ({ ...m, topK: Number(e.target.value) }))} style={{ width: 100, background: "none", border: "none", boxShadow: "none", padding: 0, accentColor: C.green }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, minWidth: 18, color: C.greenText }}>{model.topK}</span>
            </div>
          </Row>
          <Row label="Temperature" desc="Higher = more creative, lower = more deterministic.">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min="0" max="100" value={model.temp * 100} onChange={e => setModel(m => ({ ...m, temp: Number(e.target.value) / 100 }))} style={{ width: 100, background: "none", border: "none", boxShadow: "none", padding: 0, accentColor: C.green }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, minWidth: 28, color: C.greenText }}>{model.temp.toFixed(1)}</span>
            </div>
          </Row>
          <Row label="Context length" desc="Maximum token context window." last>
            <select value={model.ctxLen} onChange={e => setModel(m => ({ ...m, ctxLen: Number(e.target.value) }))} style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.text, borderRadius: 6, padding: "8px 10px", fontSize: 13, fontFamily: "'DM Mono', monospace", outline: "none", cursor: "pointer" }}>
              {[2048, 4096, 8192, 16384].map(v => <option key={v} value={v}>{v.toLocaleString()}</option>)}
            </select>
          </Row>
          <div style={{ padding: "12px 20px", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => save("model")} className="btn-green" style={{ fontSize: 13, padding: "8px 16px" }}>
              {saved === "model" ? <><Icon name="check" size={13} color="#000" /> Saved</> : "Save model config"}
            </button>
          </div>
        </Section>

        {/* Preferences */}
        <Section title="Preferences">
          <Row label="Show citations" desc="Display source document citations below each answer.">
            <Toggle value={prefs.citations} onChange={setPref("citations")} />
          </Row>
          <Row label="Save chat history" desc="Persist conversations in PostgreSQL.">
            <Toggle value={prefs.history} onChange={setPref("history")} />
          </Row>
          <Row label="Stream responses" desc="Show tokens as they're generated rather than waiting.">
            <Toggle value={prefs.streamResponse} onChange={setPref("streamResponse")} />
          </Row>
          <Row label="Debug mode" desc="Show retrieval scores and prompt details in the UI." last>
            <Toggle value={prefs.debugMode} onChange={setPref("debugMode")} />
          </Row>
        </Section>

        {/* Danger */}
        <Section title="Danger zone">
          <Row label="Clear all chat history" desc="Permanently deletes all sessions and messages from PostgreSQL.">
            <button className="btn-danger" style={{ fontSize: 13, padding: "8px 14px" }}>
              <Icon name="trash" size={13} color={C.red} /> Clear history
            </button>
          </Row>
          <Row label="Re-index all documents" desc="Wipes ChromaDB and re-embeds all documents from S3." last>
            <button className="btn-danger" style={{ fontSize: 13, padding: "8px 14px" }}>
              <Icon name="refresh" size={13} color={C.red} /> Re-index
            </button>
          </Row>
        </Section>

        {/* Sign out */}
        <div style={{ textAlign: "center", paddingBottom: 48 }}>
          <button onClick={onLogout} className="btn-ghost" style={{ fontSize: 13 }}>
            <Icon name="logout" size={13} color={C.textMuted} /> Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
