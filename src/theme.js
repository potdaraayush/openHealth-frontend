export const C = {
  bg: "#0a0c0a",
  bgCard: "#111411",
  bgCardHover: "#161a16",
  bgSidebar: "#0d0f0d",
  border: "#1e251e",
  borderHover: "#2d3a2d",
  green: "#22c55e",
  greenDim: "#16a34a",
  greenGlow: "rgba(34,197,94,0.10)",
  greenText: "#4ade80",
  text: "#f0faf0",
  textMuted: "#6b7f6b",
  textDim: "#2d3a2d",
  purple: "#a78bfa",
  amber: "#fbbf24",
  red: "#f87171",
  redGlow: "rgba(248,113,113,0.10)",
};

export const FONTS = `@import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,400&family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');`;

export const BASE_CSS = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.bg}; color: ${C.text}; font-family: 'DM Sans', sans-serif; font-weight: 300; line-height: 1.6; overflow-x: hidden; }
  ::selection { background: ${C.greenGlow}; color: ${C.greenText}; }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }
  a { color: inherit; text-decoration: none; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shimmer { 0%{opacity:0.4} 50%{opacity:1} 100%{opacity:0.4} }

  input, textarea {
    background: ${C.bgCard};
    border: 1px solid ${C.border};
    border-radius: 8px;
    color: ${C.text};
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 300;
    padding: 11px 14px;
    outline: none;
    width: 100%;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  input:focus, textarea:focus { border-color: ${C.green}; box-shadow: 0 0 0 3px ${C.greenGlow}; }
  input::placeholder, textarea::placeholder { color: ${C.textDim}; }
  textarea { resize: vertical; min-height: 80px; }

  .btn-green {
    background: ${C.green}; border: none; color: #000;
    padding: 11px 22px; border-radius: 8px; font-size: 14px;
    font-family: 'DM Sans', sans-serif; font-weight: 500; cursor: pointer;
    transition: all 0.2s; letter-spacing: 0.01em; display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-green:hover { background: #16a34a; transform: translateY(-1px); }
  .btn-green:active { transform: translateY(0); }
  .btn-green:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .btn-ghost {
    background: transparent; border: 1px solid ${C.border}; color: ${C.textMuted};
    padding: 10px 18px; border-radius: 8px; font-size: 13px;
    font-family: 'DM Sans', sans-serif; font-weight: 400; cursor: pointer;
    transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-ghost:hover { border-color: ${C.borderHover}; color: ${C.text}; }

  .btn-danger {
    background: transparent; border: 1px solid rgba(248,113,113,0.3); color: ${C.red};
    padding: 10px 18px; border-radius: 8px; font-size: 13px;
    font-family: 'DM Sans', sans-serif; font-weight: 400; cursor: pointer;
    transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px;
  }
  .btn-danger:hover { background: ${C.redGlow}; }

  .card { background: ${C.bgCard}; border: 1px solid ${C.border}; border-radius: 12px; }
  .card-hover { transition: border-color 0.2s, background 0.2s; }
  .card-hover:hover { border-color: ${C.borderHover}; background: ${C.bgCardHover}; }

  .mono { font-family: 'DM Mono', monospace; }
  .serif { font-family: 'Instrument Serif', serif; }
  .eyebrow { font-family: 'DM Mono', monospace; font-size: 11px; color: ${C.green}; letter-spacing: 0.1em; text-transform: uppercase; }

  .tag-green { background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); color: ${C.greenText}; padding: 3px 9px; border-radius: 4px; font-size: 11px; font-family: 'DM Mono', monospace; }
  .tag-purple { background: rgba(167,139,250,0.08); border: 1px solid rgba(167,139,250,0.2); color: ${C.purple}; padding: 3px 9px; border-radius: 4px; font-size: 11px; font-family: 'DM Mono', monospace; }
  .tag-amber { background: rgba(251,191,36,0.08); border: 1px solid rgba(251,191,36,0.2); color: ${C.amber}; padding: 3px 9px; border-radius: 4px; font-size: 11px; font-family: 'DM Mono', monospace; }
  .tag-red { background: rgba(248,113,113,0.08); border: 1px solid rgba(248,113,113,0.2); color: ${C.red}; padding: 3px 9px; border-radius: 4px; font-size: 11px; font-family: 'DM Mono', monospace; }

  .divider { height: 1px; background: linear-gradient(to right, transparent, ${C.border}, transparent); }

  .spinner { width: 16px; height: 16px; border: 2px solid ${C.border}; border-top-color: ${C.green}; border-radius: 50%; animation: spin 0.7s linear infinite; }
`;
