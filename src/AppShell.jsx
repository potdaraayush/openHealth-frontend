import { C } from "./theme.js";
import Icon from "./Icon.jsx";

const NAV = [
  { id: "chat", icon: "chat", label: "Chat" },
  { id: "documents", icon: "file", label: "Documents" },
  { id: "model", icon: "cpu", label: "Model" },
  { id: "settings", icon: "settings", label: "Settings" },
];

export default function AppShell({ page, onNavigate, onLogout, children }) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: C.bg }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, flexShrink: 0, background: C.bgSidebar,
        borderRight: `1px solid ${C.border}`, display: "flex",
        flexDirection: "column", padding: "0 0 16px",
      }}>
        {/* Logo */}
        <div style={{ padding: "18px 20px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 26, height: 26, background: C.green, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 2" /></svg>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 15 }}>OpenHealth</span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV.map(n => {
            const active = page === n.id;
            return (
              <button key={n.id} onClick={() => onNavigate(n.id)} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 12px", borderRadius: 8, border: "none", cursor: "pointer",
                background: active ? C.greenGlow : "transparent",
                color: active ? C.greenText : C.textMuted,
                fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: active ? 500 : 300,
                transition: "all 0.15s", width: "100%", textAlign: "left",
                borderLeft: active ? `2px solid ${C.green}` : "2px solid transparent",
              }}>
                <Icon name={n.icon} size={15} color={active ? C.green : C.textMuted} />
                {n.label}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 10px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, background: C.bgCard, border: `1px solid ${C.border}` }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(34,197,94,0.15)", border: `1px solid rgba(34,197,94,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name="user" size={13} color={C.greenText} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>user@local</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>local instance</div>
            </div>
            <button onClick={onLogout} title="Sign out" style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: C.textMuted, display: "flex" }}>
              <Icon name="logout" size={13} color={C.textMuted} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </main>
    </div>
  );
}
