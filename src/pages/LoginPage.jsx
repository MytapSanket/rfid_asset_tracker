import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const ok = login(form.username, form.password);
      if (!ok) {
        setError("Invalid credentials. Try admin/admin123 or staff/staff123");
      } else {
        navigate("/dashboard", { replace: true });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="login-bg">
      <div className="login-grid-overlay" />
      <div className="login-card">
        <div className="login-logo-area">
          <div className="login-icon-wrap">
            <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
              <rect x="2" y="2" width="34" height="34" rx="4" stroke="#00E5FF" strokeWidth="2"/>
              <rect x="8" y="8" width="10" height="10" fill="#00E5FF" opacity="0.9"/>
              <rect x="20" y="8" width="10" height="4" fill="#00E5FF" opacity="0.6"/>
              <rect x="20" y="14" width="10" height="4" fill="#00E5FF" opacity="0.4"/>
              <rect x="8" y="20" width="22" height="2" fill="#00E5FF" opacity="0.5"/>
              <rect x="8" y="24" width="15" height="2" fill="#00E5FF" opacity="0.4"/>
              <rect x="8" y="28" width="10" height="2" fill="#00E5FF" opacity="0.3"/>
            </svg>
          </div>
          <div>
            <h1 className="login-title">RFID<span>TRACK</span></h1>
            <p className="login-subtitle">Asset Tracking System</p>
          </div>
        </div>

        <div className="login-divider" />

        <form onSubmit={handleSubmit} className="login-form">
          <div className="field-group">
            <label className="field-label">USERNAME</label>
            <div className="input-wrap">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <input
                className="login-input"
                type="text"
                placeholder="Enter username"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                required
              />
            </div>
          </div>
          <div className="field-group">
            <label className="field-label">PASSWORD</label>
            <div className="input-wrap">
              <span className="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                className="login-input"
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
              />
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className={`login-btn${loading ? " loading" : ""}`} disabled={loading}>
            {loading ? (
              <span className="btn-loader"><span /><span /><span /></span>
            ) : "SIGN IN →"}
          </button>
        </form>

        <div className="login-hints">
          <div className="hint-row"><span className="hint-badge admin">ADMIN</span><span>admin / admin123</span></div>
          <div className="hint-row"><span className="hint-badge staff">STAFF</span><span>staff / staff123</span></div>
        </div>
      </div>

      <div className="login-footer">
        <span className="pulse-dot" />
        System Online · 4 Readers Active · v2.1.0
      </div>
    </div>
  );
}
