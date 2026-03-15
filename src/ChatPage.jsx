import { useState, useRef, useEffect } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";
import { api } from "./useApi.js";

const DEMO_SESSIONS = [
  { id: "1", title: "Persistent low-grade fever", ts: "2h ago", active: true },
  { id: "2", title: "Metformin side effects", ts: "Yesterday" },
  { id: "3", title: "Hypertension lifestyle changes", ts: "3 days ago" },
  { id: "4", title: "Sleep quality and cortisol", ts: "Last week" },
];

const WELCOME = {
  role: "assistant",
  id: "welcome",
  text: "Hello. I'm your private medical assistant, running entirely on your local machine.\n\nAsk me any health question — I'll search your medical document library and generate a grounded, cited response. No data leaves your device.",
  cites: [],
};

function CiteBadge({ source }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "rgba(34,197,94,0.08)", border: `1px solid rgba(34,197,94,0.2)`, color: C.greenText, padding: "2px 8px", borderRadius: 4, fontSize: 11, fontFamily: "'DM Mono', monospace", marginTop: 6, marginRight: 4 }}>
      <Icon name="doc" size={10} color={C.greenText} />
      {source}
    </span>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  if (isUser) return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20, animation: "fadeUp 0.3s ease" }}>
      <div style={{ background: C.greenGlow, border: `1px solid rgba(34,197,94,0.2)`, borderRadius: "14px 14px 2px 14px", padding: "12px 16px", maxWidth: 480, fontSize: 14, color: C.greenText, lineHeight: 1.6 }}>
        {msg.text}
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 24, animation: "fadeUp 0.3s ease" }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(167,139,250,0.12)", border: `1px solid rgba(167,139,250,0.25)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke={C.purple} strokeWidth="1.5"><path d="M8 1C5.8 1 4 2.8 4 5c0 1.5.8 2.8 2 3.5L8 13l2-4.5C11.2 7.8 12 6.5 12 5c0-2.2-1.8-4-4-4z" /></svg>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: "14px 14px 14px 2px", padding: "14px 18px", fontSize: 14, color: "#c8d8c8", lineHeight: 1.7, maxWidth: 640, whiteSpace: "pre-wrap" }}>
          {msg.thinking ? (
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              {[0, 0.18, 0.36].map((d, i) => (
                <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.textDim, animation: `pulse-dot 1.2s ${d}s ease infinite` }} />
              ))}
            </div>
          ) : msg.text}
          {msg.cites?.length > 0 && (
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.border}` }}>
              {msg.cites.map((c, i) => <CiteBadge key={i} source={c} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ChatPage({ sessionId }) {
  const [sessions, setSessions] = useState(DEMO_SESSIONS);
  const [activeSession, setActiveSession] = useState(DEMO_SESSIONS[0].id);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg = { role: "user", id: Date.now(), text };
    const thinkingMsg = { role: "assistant", id: Date.now() + 1, thinking: true, text: "", cites: [] };
    setMessages(m => [...m, userMsg, thinkingMsg]);
    setLoading(true);

    try {
      const { ok, data, error } = await api.post(`/v1/chat/sessions/${activeSession}/messages`, { message: text });
      setMessages(m => m.slice(0, -1).concat({
        role: "assistant", id: Date.now() + 2,
        text: ok ? (data.answer || "No response received.") : (error || "Request failed."),
        cites: ok ? (data.sources || []) : [],
      }));
    } catch {
      setMessages(m => m.slice(0, -1).concat({
        role: "assistant", id: Date.now() + 2,
        text: "Could not reach the chat service. Make sure the orchestrator is running on :5002.",
        cites: [],
      }));
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const newSession = () => {
    const id = String(Date.now());
    const title = newTitle.trim() || "New conversation";
    setSessions(s => [{ id, title, ts: "Just now", active: true }, ...s]);
    setActiveSession(id);
    setMessages([WELCOME]);
    setNewTitle("");
  };

  const handleKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Session sidebar */}
      <div style={{ width: 240, flexShrink: 0, background: C.bgSidebar, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 12px", borderBottom: `1px solid ${C.border}` }}>
          <button onClick={newSession} className="btn-ghost" style={{ width: "100%", justifyContent: "center", fontSize: 13 }}>
            <Icon name="plus" size={13} color={C.textMuted} /> New chat
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 8px" }}>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: C.textDim, padding: "6px 8px 4px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Recent</div>
          {sessions.map(s => (
            <button key={s.id} onClick={() => setActiveSession(s.id)} style={{
              width: "100%", textAlign: "left", padding: "9px 10px", borderRadius: 7, border: "none", cursor: "pointer",
              background: activeSession === s.id ? C.greenGlow : "transparent",
              borderLeft: activeSession === s.id ? `2px solid ${C.green}` : "2px solid transparent",
              transition: "all 0.15s", marginBottom: 1,
            }}>
              <div style={{ fontSize: 13, color: activeSession === s.id ? C.text : C.textMuted, fontWeight: activeSession === s.id ? 500 : 300, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "'DM Sans', sans-serif" }}>{s.title}</div>
              <div style={{ fontSize: 11, color: C.textDim, marginTop: 1, fontFamily: "'DM Mono', monospace" }}>{s.ts}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "14px 24px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 500 }}>{sessions.find(s => s.id === activeSession)?.title || "Chat"}</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, animation: "pulse-dot 2s ease infinite" }} />
              <span style={{ fontSize: 11, color: C.textMuted, fontFamily: "'DM Mono', monospace" }}>llama3-medical · localhost:11434</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-ghost" style={{ fontSize: 12, padding: "7px 12px" }}>
              <Icon name="trash" size={13} color={C.textMuted} /> Clear
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          {messages.map(m => <Message key={m.id} msg={m} />)}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${C.border}`, flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-end", background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 12px", transition: "border-color 0.2s" }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask a health question… (Enter to send, Shift+Enter for newline)"
              style={{ flex: 1, background: "transparent", border: "none", boxShadow: "none", resize: "none", minHeight: 44, maxHeight: 160, fontSize: 14, color: C.text, padding: 0, lineHeight: 1.6, outline: "none" }}
              rows={1}
            />
            <button onClick={sendMessage} disabled={loading || !input.trim()} className="btn-green" style={{ padding: "9px 12px", borderRadius: 8, flexShrink: 0, opacity: (!input.trim() || loading) ? 0.4 : 1 }}>
              {loading ? <div className="spinner" style={{ borderTopColor: "#000" }} /> : <Icon name="send" size={14} color="#000" />}
            </button>
          </div>
          <div style={{ textAlign: "center", fontSize: 11, color: C.textDim, marginTop: 8, fontFamily: "'DM Mono', monospace" }}>
            All inference runs locally · no data leaves your machine
          </div>
        </div>
      </div>
    </div>
  );
}
