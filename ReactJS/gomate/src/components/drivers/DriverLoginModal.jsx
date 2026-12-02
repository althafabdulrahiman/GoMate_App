import { useContext, useEffect, useState } from "react";
import { KeyFill, XLg } from "react-bootstrap-icons";
import { LoginContext } from "../../context/UserContext";
import { API_URL } from "../../config";

// Admin dialog: create a login (username + password) for a driver.
const DriverLoginModal = ({ driver, onClose, onCreated }) => {
  const { token } = useContext(LoginContext);
  const [username, setUsername] = useState(
    (driver.Name || "").toLowerCase().replace(/\s+/g, "")
  );
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/auth/driverAccount`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          driverId: driver._id,
          username,
          password,
          email,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not create login");
      onCreated(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="gm-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gm-dialog" role="dialog" aria-modal="true">
        <div className="gm-dialog-header">
          <div className="gm-panel-icon">
            <KeyFill size={16} />
          </div>
          <div className="gm-dialog-heading">
            <h5>Create driver login</h5>
            <p>{driver.Name} will use this to sign in on the Driver tab.</p>
          </div>
          <button className="gm-action-btn" onClick={onClose} title="Close">
            <XLg size={12} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ padding: "18px 20px", display: "grid", gap: 14 }}>
            <div className="gm-field">
              <label className="gm-label">Username</label>
              <input
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value.trim())}
                required
              />
            </div>
            <div className="gm-field">
              <label className="gm-label">Password</label>
              <input
                className="form-control"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 4 characters"
                required
              />
            </div>
            <div className="gm-field">
              <label className="gm-label">Email (optional)</label>
              <input
                className="form-control"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="For password reset"
              />
            </div>
            {error && <div className="gm-alert gm-alert-error">{error}</div>}
          </div>

          <div className="gm-dialog-footer" style={{ gap: 10 }}>
            <button type="button" className="gm-btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn gm-btn-gold px-4"
              disabled={saving}
            >
              {saving ? "Creating…" : "Create login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DriverLoginModal;
