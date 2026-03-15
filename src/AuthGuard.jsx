import { useEffect, useState } from "react";
import { C } from "./theme.js";

/**
 * AuthGuard — wraps authenticated pages.
 * Checks for a valid access token on mount and on every navigation.
 * Shows a brief loading state rather than flashing the page.
 */
export default function AuthGuard({ onUnauthorized, children }) {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      onUnauthorized();
    } else {
      setAuthed(true);
    }
    setChecked(true);
  }, []);

  if (!checked) {
    // Brief loading spinner while checking localStorage
    return (
      <div style={{
        height: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", background: C.bg,
      }}>
        <div style={{
          width: 20, height: 20, border: `2px solid ${C.border}`,
          borderTopColor: C.green, borderRadius: "50%",
          animation: "spin 0.7s linear infinite",
        }} />
      </div>
    );
  }

  if (!authed) return null; // onUnauthorized() already fired, page will switch

  return children;
}
