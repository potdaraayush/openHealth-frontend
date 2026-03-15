import { C } from "./theme.js";
import Icon from "./Icon.jsx";

export default function NotFoundPage({ onNavigate }) {
  return (
    <div style={{
      minHeight: "100vh", background: C.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", textAlign: "center", padding: 40,
    }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 80, fontWeight: 300, color: C.textDim, lineHeight: 1, marginBottom: 24 }}>
        404
      </div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2rem", fontWeight: 400, marginBottom: 12 }}>
        Page not found
      </h1>
      <p style={{ color: C.textMuted, fontSize: 14, marginBottom: 36, maxWidth: 360 }}>
        The route you're looking for doesn't exist. Maybe you were trying to reach the chat interface?
      </p>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={() => onNavigate("chat")} className="btn-green" style={{ fontSize: 14 }}>
          <Icon name="chat" size={14} color="#000" /> Go to chat
        </button>
        <button onClick={() => onNavigate("login")} className="btn-ghost" style={{ fontSize: 13 }}>
          Sign in
        </button>
      </div>

      <div style={{
        marginTop: 60, fontFamily: "'DM Mono', monospace", fontSize: 12,
        color: C.textDim, lineHeight: 2,
      }}>
        <div><span style={{ color: C.textDim }}>$ </span><span style={{ color: C.green }}>curl</span> localhost:5000/health</div>
        <div style={{ color: C.textDim }}>{"{"} "status": "ok", "services": 5 {"}"}</div>
      </div>
    </div>
  );
}
