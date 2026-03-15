# OpenHealth — Frontend

React + Vite frontend for the OpenHealth local AI health assistant.
Dark medical theme · DM Sans + Instrument Serif + DM Mono · No UI library dependencies.

---

## Complete file map

```
openhealth-frontend/
├── index.html                  # Vite entry — FOUC-safe dark bg before JS
├── package.json
├── vite.config.js              # Dev proxy + production outDir → Flask static
└── src/
    ├── main.jsx                # React root, imports index.css
    ├── index.css               # Base reset loaded before hydration (no FOUC)
    ├── theme.js                # C{} color tokens + BASE_CSS injected by App
    ├── useApi.js               # Fetch wrapper: auth headers, 401→refresh→retry
    ├── App.jsx                 # Root router: all pages, AuthGuard, session toast
    ├── AuthGuard.jsx           # Wraps private pages, shows spinner while checking
    ├── AppShell.jsx            # Sidebar + nav for authenticated pages
    ├── Icon.jsx                # Inline SVG icon system (no icon library)
    ├── LandingPage.jsx         # Public marketing page
    ├── LoginPage.jsx           # JWT login, split panel
    ├── SignupPage.jsx          # Signup with password strength meter
    ├── OnboardingPage.jsx      # First-run setup wizard (Ollama, model, services)
    ├── ChatPage.jsx            # Main chat UI: sessions sidebar, citations, streaming
    ├── DocumentsPage.jsx       # PDF drag-and-drop upload, ingestion status
    ├── ModelPage.jsx           # Service health checks, RAM/VRAM bars, system log
    ├── SettingsPage.jsx        # Profile, password, model config, toggles, danger zone
    └── NotFoundPage.jsx        # 404 fallback
```

---

## Page routing

App.jsx uses a simple `page` state string — no react-router needed.

| page value   | Component        | Auth required | Notes |
|---|---|---|---|
| `landing`    | LandingPage      | No  | Shown on first visit only |
| `login`      | LoginPage        | No  |  |
| `signup`     | SignupPage        | No  |  |
| `onboarding` | OnboardingPage   | Yes | Shown after first login |
| `chat`       | ChatPage         | Yes | Default after onboarding |
| `documents`  | DocumentsPage    | Yes |  |
| `model`      | ModelPage        | Yes |  |
| `settings`   | SettingsPage     | Yes |  |
| anything else | NotFoundPage    | No  | 404 fallback |

---

## Auth flow

```
First visit
  → LandingPage → LoginPage → OnboardingPage → ChatPage

Return visit (no token)
  → LoginPage → ChatPage

Return visit (valid token in localStorage)
  → ChatPage directly

Token expires mid-session
  → useApi.js silently calls /v1/auth/refresh
  → If refresh succeeds: retries original request transparently
  → If refresh fails: clears tokens, redirects to login, shows toast
```

---

## API endpoints used

| Page         | Method | Endpoint                              |
|---|---|---|
| Login        | POST   | `/v1/auth/login`                      |
| Signup       | POST   | `/v1/auth/signup`                     |
| Token refresh | POST  | `/v1/auth/refresh`                    |
| Profile save | PUT    | `/v1/auth/profile`                    |
| Password     | POST   | `/v1/auth/password`                   |
| Chat         | POST   | `/v1/chat/sessions/:id/messages`      |
| Documents    | POST   | `/v1/documents/ingest`                |
| Documents    | DELETE | `/v1/documents/:id`                   |
| Documents    | GET    | `/v1/documents`                       |
| Settings     | PUT    | `/v1/settings/model`                  |
| Health check | GET    | `http://localhost:{port}/health`       |

All authenticated requests are handled automatically by `useApi.js` —
it attaches the Bearer token and silently refreshes on 401.

---

## Setup

```bash
# Install dependencies
npm install

# Dev server on :3000, proxies /v1/* → :5000 (API gateway)
npm run dev

# Production build → outputs to ../frontend/static/dist
# (adjust outDir in vite.config.js to match your Flask static path)
npm run build
```

### First time running

1. Install [Ollama](https://ollama.ai/download)
2. `ollama run gguf_doctor_model_llama`
3. `ollama pull nomic-embed-text`
4. `./run_local.ps1` (starts all 5 backend services)
5. `npm run dev`
6. Open http://localhost:3000 — the onboarding wizard guides you through the rest

---

## Design system

- **Colors**: defined in `theme.js` as `C.*` constants, used via inline styles
- **Global CSS**: `BASE_CSS` from `theme.js` injected by `App.jsx` via `<style>` tag; `index.css` handles pre-hydration reset
- **Fonts**: Instrument Serif (headings) · DM Sans (body) · DM Mono (code/labels) — loaded via Google Fonts
- **Buttons**: `.btn-green`, `.btn-ghost`, `.btn-danger` defined in BASE_CSS
- **No external UI library** — all components hand-built with inline styles

---

## Production deployment

Change `vite.config.js` `build.outDir` to point at your Flask `static/` folder,
then add this to your Flask `serve.py`:

```python
from flask import send_from_directory

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_react(path):
    dist = os.path.join(app.static_folder, "dist")
    if path and os.path.exists(os.path.join(dist, path)):
        return send_from_directory(dist, path)
    return send_from_directory(dist, "index.html")
```
