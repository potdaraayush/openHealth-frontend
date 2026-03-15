import { useState, useEffect } from "react";
import { BASE_CSS } from "./theme.js";
import { setUnauthorizedHandler } from "./useApi.js";

import AuthGuard from "./AuthGuard.jsx";
import AppShell from "./AppShell.jsx";

import LandingPage from "./LandingPage.jsx";
import LoginPage from "./LoginPage.jsx";
import SignupPage from "./SignupPage.jsx";
import OnboardingPage from "./OnboardingPage.jsx";
import ChatPage from "./ChatPage.jsx";
import DocumentsPage from "./DocumentsPage.jsx";
import ModelPage from "./ModelPage.jsx";
import SettingsPage from "./SettingsPage.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

const APP_PAGES = ["chat", "documents", "model", "settings"];
const PUBLIC_PAGES = ["landing", "login", "signup", "onboarding"];

function isFirstVisit() { return !localStorage.getItem("oh_visited"); }
function markVisited() { localStorage.setItem("oh_visited", "1"); }
function hasValidToken() { return !!localStorage.getItem("access_token"); }

function getInitialPage() {
  if (hasValidToken()) return "chat";
  if (isFirstVisit()) return "landing";
  return "login";
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [sessionExpiredBanner, setSessionExpiredBanner] = useState(false);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setPage("login");
      setSessionExpiredBanner(true);
    });
  }, []);

  useEffect(() => {
    if (!sessionExpiredBanner) return;
    const t = setTimeout(() => setSessionExpiredBanner(false), 4000);
    return () => clearTimeout(t);
  }, [sessionExpiredBanner]);

  const navigate = (p) => {
    if (APP_PAGES.includes(p) && !hasValidToken()) { setPage("login"); return; }
    setPage(p);
  };

  const handleLogin = () => {
    if (isFirstVisit()) { setPage("onboarding"); } else { setPage("chat"); }
  };

  const handleOnboardingComplete = () => { markVisited(); setPage("chat"); };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setPage("login");
  };

  return (
    <>
      <style>{BASE_CSS}</style>

      {sessionExpiredBanner && (
        <div style={{
          position: "fixed", top: 16, right: 16, zIndex: 9999,
          background: "#111411", border: "1px solid rgba(248,113,113,0.3)",
          borderRadius: 10, padding: "12px 18px", display: "flex", alignItems: "center", gap: 10,
          animation: "fadeUp 0.3s ease", boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f87171" }} />
          <span style={{ fontSize: 13, color: "#f87171", fontFamily: "'DM Sans', sans-serif" }}>
            Session expired — please sign in again
          </span>
        </div>
      )}

      {page === "landing"    && <LandingPage onNavigate={navigate} />}
      {page === "login"      && <LoginPage onLogin={handleLogin} onNavigate={navigate} />}
      {page === "signup"     && <SignupPage onSignup={() => navigate("login")} onNavigate={navigate} />}

      {page === "onboarding" && (
        <AuthGuard onUnauthorized={() => navigate("login")}>
          <OnboardingPage onComplete={handleOnboardingComplete} />
        </AuthGuard>
      )}

      {APP_PAGES.includes(page) && (
        <AuthGuard onUnauthorized={() => navigate("login")}>
          <AppShell page={page} onNavigate={navigate} onLogout={handleLogout}>
            {page === "chat"      && <ChatPage />}
            {page === "documents" && <DocumentsPage />}
            {page === "model"     && <ModelPage />}
            {page === "settings"  && <SettingsPage onNavigate={navigate} onLogout={handleLogout} />}
          </AppShell>
        </AuthGuard>
      )}

      {!PUBLIC_PAGES.includes(page) && !APP_PAGES.includes(page) && (
        <NotFoundPage onNavigate={navigate} />
      )}
    </>
  );
}
