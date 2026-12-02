import { useState } from "react";
import { ShieldLock } from "react-bootstrap-icons";
import { API_URL } from "../../config";

// Opened from the emailed link: /reset-password?token=...
const ResetPassword = ({ onDone }) => {
  const token = new URLSearchParams(window.location.search).get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState(
    token ? null : { type: "error", text: "This reset link is invalid." }
  );
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setNotice({ type: "error", text: "Passwords do not match." });
      return;
    }
    setNotice(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ type: "error", text: data.message || "Could not reset password." });
        return;
      }
      setDone(true);
      setNotice({ type: "success", text: data.message });
    } catch {
      setNotice({ type: "error", text: "Could not reach the server. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gm-login">
      <div className="container">
        <div className="gm-card gm-login-card p-4">
          <div className="mb-1 text-center gm-brand">
            <h1 style={{ fontSize: "2.6rem" }}>GoMate</h1>
          </div>
          <p className="text-center mb-3" style={{ color: "var(--gm-text-muted)" }}>
            <ShieldLock size={14} className="me-1" />
            Choose a new password
          </p>

          {notice && (
            <div className={`gm-alert gm-alert-${notice.type} mb-3`}>{notice.text}</div>
          )}

          {done || !token ? (
            <button className="btn gm-btn-gold w-100" onClick={onDone}>
              Go to sign in
            </button>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">New password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Confirm password</label>
                <input
                  type="password"
                  className="form-control"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                  required
                />
              </div>
              <button type="submit" className="btn gm-btn-gold w-100" disabled={loading}>
                {loading ? "Saving…" : "Update password"}
              </button>
              <div className="text-center mt-3">
                <button type="button" className="gm-link-btn" onClick={onDone}>
                  Back to sign in
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
