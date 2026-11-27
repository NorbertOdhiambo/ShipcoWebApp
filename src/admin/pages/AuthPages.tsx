import { useAuth } from "../auth/AuthProvider";
import { demoMode, safeDestination } from "../auth/state";
import { authService } from "../api/auth";
import { AdminApiError, adminApiConfig } from "../api/client";
import { adminNavigate } from "../components/AdminShell";
import { FormEvent, useEffect, useState } from "react";
import { AdminIcon } from "../components/AdminIcon";
import { AdminLink } from "../components/AdminShell";

function AuthBrand() {
  return (
    <AdminLink to="/" className="admin-auth-brand">
      <span>S</span>
      <div>
        <strong>SHIPCO</strong>
        <small>GLOBAL LTD · ADMINISTRATION</small>
      </div>
    </AdminLink>
  );
}

function AuthAside() {
  return (
    <aside className="admin-auth-aside">
      <div className="auth-aside-overlay" />
      <AuthBrand />
      <div className="auth-aside-copy">
        <span>SECURE ADMINISTRATION</span>
        <h2>Precision behind every digital operation.</h2>
        <p>
          A focused workspace for Shipco website, customer, recruitment and cargo administration.
        </p>
      </div>
      <small>Authentication will be enforced by Laravel Sanctum.</small>
    </aside>
  );
}

export function AdminLogin() {
  const auth = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (demoMode) { setMessage("Use the explicit demonstration link. Demo mode does not authenticate administrators."); return; }
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setMessage("");
    try {
      await auth.login({ email: String(data.get("email")).trim(), password: String(data.get("password")), remember: data.get("remember") === "on" });
      adminNavigate(safeDestination(new URLSearchParams(window.location.search).get("redirect")));
    } catch (error) {
      setMessage(error instanceof AdminApiError ? [error.message, ...Object.values(error.errors ?? {}).flat()].join(" ") : "Unable to verify authentication.");
    } finally { setLoading(false); }
  }
  return (
    <div className="admin-auth-page">
      <AuthAside />
      <main className="admin-auth-main">
        <div className="admin-auth-mobile-brand">
          <AuthBrand />
        </div>
        <div className="admin-auth-card">
          <span className="admin-kicker">ADMINISTRATOR ACCESS</span>
          <h1>Welcome back.</h1>
          <p>
            Sign in to the Shipco administration workspace when backend authentication is available.
          </p>
          <div className="admin-auth-notice">
            <span />
            <p>{demoMode ? "Explicit demonstration mode · not real authentication" : adminApiConfig.connected ? "Configured Laravel API · session verification required" : "Authentication unavailable · Laravel API not configured"}</p>
          </div>
          {demoMode && <AdminLink to="/admin" onClick={() => { void auth.refresh(); }} className="admin-back-link">Open explicitly enabled frontend demonstration</AdminLink>}
          {(auth.error && !message) && <p role="alert">{auth.error}</p>}
          <form onSubmit={submit}>
            <label>
              Email address
              <input name="email" required type="email" autoComplete="email" placeholder="name@shipcoltd.com" />
            </label>
            <label>
              Password
              <div className="admin-password-field">
                <input
                  required
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <AdminIcon name="eye" />
                </button>
              </div>
            </label>
            <div className="admin-auth-options">
              <label className="admin-checkbox">
                <input name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>
              <AdminLink to="/admin/forgot-password">Forgot password?</AdminLink>
            </div>
            {message && (
              <div className="admin-auth-message" role="alert">
                {message}
              </div>
            )}
            <button className="admin-primary-button" disabled={loading}>
              {loading ? "Checking connection…" : "Sign in"} <AdminIcon name="arrow" />
            </button>
          </form>
          <div className="admin-auth-foot">
            <AdminLink to="/">← Return to public website</AdminLink>
            <span>No public registration</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AdminForgotPassword() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    setLoading(true); setMessage("");
    try { await authService.forgotPassword(email); setSubmitted(true); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Recovery service unavailable."); }
    finally { setLoading(false); }
  }
  return (
    <div className="admin-auth-page">
      <AuthAside />
      <main className="admin-auth-main">
        <div className="admin-auth-mobile-brand">
          <AuthBrand />
        </div>
        <div className="admin-auth-card">
          <span className="admin-kicker">ACCOUNT RECOVERY</span>
          <h1>Reset your password.</h1>
          {submitted ? (
            <div className="admin-auth-confirmation">
              <span>
                <AdminIcon name="mail" />
              </span>
              <h2>Request accepted.</h2>
              <p>
                If this address is eligible, reset instructions will be provided.
              </p>
              <AdminLink to="/admin/login" className="admin-primary-button">
                Return to login <AdminIcon name="arrow" />
              </AdminLink>
            </div>
          ) : (
            <>
              <p>
                Enter your administrator email. When connected, Laravel will send secure reset
                instructions.
              </p>
              <form onSubmit={submit}>
                <label>
                  Email address
                  <input
                    name="email"
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="name@shipcoltd.com"
                  />
                </label>
                {message && <p role="alert">{message}</p>}
                <button className="admin-primary-button" disabled={loading}>
                  {loading ? "Preparing request…" : "Request reset instructions"}{" "}
                  <AdminIcon name="arrow" />
                </button>
              </form>
              <AdminLink to="/admin/login" className="admin-back-link">
                ← Return to login
              </AdminLink>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export function AdminInvitation() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const token = new URLSearchParams(window.location.search).get("token") ?? "";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    let active = true;
    if (!token) { setMessage("An invitation token is required."); return; }
    setLoading(true);
    authService.validateInvitation(token).then((result) => { if (active) setEmail(result.data.email); })
      .catch((error) => { if (active) setMessage(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmation")) { setMessage("The password confirmation does not match."); return; }
    setLoading(true);
    try {
      await authService.acceptInvitation({ token, password: String(data.get("password")), password_confirmation: String(data.get("confirmation")) });
      setEmail(""); setMessage("Invitation accepted by the server. Please sign in.");
    } catch (error) { setMessage(error instanceof AdminApiError ? [error.message, ...Object.values(error.errors ?? {}).flat()].join(" ") : "Invitation service unavailable."); }
    finally { setLoading(false); }
  }
  return (
    <div className="admin-auth-page">
      <AuthAside />
      <main className="admin-auth-main">
        <div className="admin-auth-mobile-brand">
          <AuthBrand />
        </div>
        <div className="admin-auth-card">
          <span className="admin-kicker">ADMINISTRATOR INVITATION</span>
          <h1>Complete your account.</h1>
          <p>
            An invitation must be validated by the Laravel service before account creation.
          </p>
          <form onSubmit={submit}>
            <label>
              Invited email
              <input name="email" readOnly value={email} aria-describedby="demo-email" />
            </label>
            <small id="demo-email" className="admin-field-help">
              Loaded only after server validation.
            </small>
            <label>
              Set password
              <div className="admin-password-field">
                <input
                  required
                  minLength={12}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <AdminIcon name="eye" />
                </button>
              </div>
            </label>
            <label>
              Confirm password
              <input
                required
                minLength={12}
                name="confirmation"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
              />
            </label>
            {message && (
              <div className="admin-auth-message" role="status">
                {message}
              </div>
            )}
            <button className="admin-primary-button" disabled={loading || !email}>
              {loading ? "Checking invitation…" : "Accept invitation"} <AdminIcon name="arrow" />
            </button>
          </form>
          <AdminLink to="/admin/login" className="admin-back-link">
            Already have access? Sign in
          </AdminLink>
        </div>
      </main>
    </div>
  );
}
