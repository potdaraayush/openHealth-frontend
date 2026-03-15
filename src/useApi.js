/**
 * useApi — shared API client with:
 *   - Auto-attach Authorization header
 *   - Silent access-token refresh on 401 using refresh token
 *   - Retry original request once after refresh
 *   - Redirect to login if refresh also fails
 *   - Consistent error shape: { ok, status, data, error }
 */

let onUnauthorized = null; // set by App.jsx via setUnauthorizedHandler()

export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh_token");
  if (!refresh) return false;

  try {
    const res = await fetch("/v1/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refresh }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    localStorage.setItem("access_token", data.access_token);
    return true;
  } catch {
    return false;
  }
}

async function apiFetch(url, options = {}, retry = true) {
  const token = localStorage.getItem("access_token");

  const headers = {
    ...(options.body && !(options.body instanceof FormData)
      ? { "Content-Type": "application/json" }
      : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let res;
  try {
    res = await fetch(url, { ...options, headers });
  } catch (err) {
    return { ok: false, status: 0, data: null, error: "Network error — is the API gateway running on :5000?" };
  }

  // 401 → try token refresh once
  if (res.status === 401 && retry) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return apiFetch(url, options, false); // retry with new token, no further retry
    } else {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      onUnauthorized?.();
      return { ok: false, status: 401, data: null, error: "Session expired. Please sign in again." };
    }
  }

  let data = null;
  const contentType = res.headers.get("content-type") || "";
  try {
    data = contentType.includes("application/json") ? await res.json() : await res.text();
  } catch {
    data = null;
  }

  return {
    ok: res.ok,
    status: res.status,
    data,
    error: res.ok ? null : (data?.message || data?.error || `HTTP ${res.status}`),
  };
}

// Convenience methods
export const api = {
  get: (url, opts) => apiFetch(url, { method: "GET", ...opts }),
  post: (url, body, opts) =>
    apiFetch(url, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
      ...opts,
    }),
  delete: (url, opts) => apiFetch(url, { method: "DELETE", ...opts }),
  put: (url, body, opts) =>
    apiFetch(url, {
      method: "PUT",
      body: JSON.stringify(body),
      ...opts,
    }),
};
