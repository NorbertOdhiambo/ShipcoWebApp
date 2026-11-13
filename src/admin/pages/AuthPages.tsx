import { FormEvent, useState } from "react";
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
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    window.setTimeout(() => {
      setLoading(false);
      setMessage("Authentication is not connected. No credentials were transmitted or stored.");
    }, 700);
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
            <p>Frontend interface only · Laravel Sanctum is not connected</p>
          </div>
          <form onSubmit={submit}>
            <label>
              Email address
              <input required type="email" autoComplete="email" placeholder="name@shipcoltd.com" />
            </label>
            <label>
              Password
              <div className="admin-password-field">
                <input
                  required
                  minLength={8}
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
                <input type="checkbox" />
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
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 650);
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
              <h2>Interface request complete.</h2>
              <p>
                No email was sent. Laravel Mail and secure reset tokens will be connected in a later
                stage.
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
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="name@shipcoltd.com"
                  />
                </label>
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
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmation")) {
      setMessage("The password confirmation does not match.");
      return;
    }
    setMessage(
      "The interface is valid. No invitation was accepted because the Laravel invitation service is not connected.",
    );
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
            This demonstration shows the future invitation acceptance experience. Invitation
            validity will be verified by Laravel.
          </p>
          <form onSubmit={submit}>
            <label>
              Invited email
              <input readOnly value="invited.user@shipcoltd.com" aria-describedby="demo-email" />
            </label>
            <small id="demo-email" className="admin-field-help">
              Demonstration email only.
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
            <button className="admin-primary-button">
              Validate invitation form <AdminIcon name="arrow" />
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
