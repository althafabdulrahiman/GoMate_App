import { useContext, useEffect, useState } from "react";
import { PersonBadge, PersonGear, ArrowLeft } from "react-bootstrap-icons";
import { LoginContext } from "../context/UserContext";
import GoogleButton from "./auth/GoogleButton";
import { API_URL } from "../config";

const API = `${API_URL}/auth`;

const postJson = async (path, body) => {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
};

const Login = () => {
  const [view, setView] = useState("login"); // "login" | "signup" | "forgot"
  const [mode, setMode] = useState("staff"); // "staff" | "driver"
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState(null); // { type, text }
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({ googleClientId: null });

  const { login } = useContext(LoginContext);

  useEffect(() => {
    fetch(`${API}/config`)
      .then((r) => r.json())
      .then(setConfig)
      .catch(() => {});
  }, []);

  const go = (nextView, keepNotice = false) => {
    setView(nextView);
    setPassword("");
    setConfirm("");
    if (!keepNotice) setNotice(null);
  };

  const switchMode = (next) => {
    setMode(next);
    setNotice(null);
  };

  // Shared by password and Google sign-in
  const finishLogin = (data) => {
    const isDriverAccount = data.role === "driver";
    if (mode === "driver" && !isDriverAccount) {
      setNotice({
        type: "error",
        text: "This is a staff account. Use the Staff tab to sign in.",
      });
      return;
    }
    if (mode === "staff" && isDriverAccount) {
      setNotice({
        type: "error",
        text: "This is a driver account. Use the Driver tab to sign in.",
      });
      return;
    }
    login({
      token: data.token,
      role: data.role,
      username: data.username,
      driverId: data.driverId,
    });
  };

  const run = async (fn) => {
    setNotice(null);
    setLoading(true);
    try {
      await fn();
    } catch {
      setNotice({
        type: "error",
        text: "Could not reach the server. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    run(async () => {
      const { ok, data } = await postJson("/login", { username, password });
      if (!ok) {
        setNotice({
          type: data.message?.includes("approv") ? "info" : "error",
          text: data.message || "Invalid username or password.",
        });
        setPassword("");
        return;
      }
      finishLogin(data);
    });
  };

  const handleGoogle = (credential) => {
    run(async () => {
      const { ok, data } = await postJson("/google", { credential });
      if (!ok) {
        setNotice({
          type: data.message?.includes("approv") ? "info" : "error",
          text: data.message || "Google sign-in failed.",
        });
        return;
      }
      finishLogin(data);
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setNotice({ type: "error", text: "Passwords do not match." });
      return;
    }
    run(async () => {
      const { ok, data } = await postJson("/register", {
        username,
        email,
        password,
      });
      if (!ok) {
        setNotice({
          type: "error",
          text: data.message || "Could not create the account.",
        });
        return;
      }
      setNotice({ type: "success", text: data.message });
      setMode("staff");
      go("login", true);
    });
  };

  const handleForgot = (e) => {
    e.preventDefault();
    run(async () => {
      const { data } = await postJson("/forgot-password", { email });
      setNotice({
        type: "success",
        text:
          data.message ||
          "If an account exists for that email, a reset link has been sent.",
      });
    });
  };

  const subtitle = {
    login:
      mode === "driver"
        ? "Driver sign in — view your assigned trips"
        : "Staff sign in — manage fleet and orders",
    signup: "Create a staff account",
    forgot: "Reset your password",
  }[view];

  return (
    <div className="gm-login">
      <div className="container">
      <div className="row justify-content-center align-items-center g-4 g-lg-5">
        {/* Left Side - Auth card */}
        <div className="col-12 col-md-6 col-lg-5">
        <div className="gm-card gm-login-card p-4">
          <div className="mb-1 text-center gm-brand">
            <h1 style={{ fontSize: "2.6rem" }}>GoMate</h1>
          </div>
          <p className="text-center mb-3" style={{ color: "var(--gm-text-muted)" }}>
            {subtitle}
          </p>

          {notice && (
            <div className={`gm-alert gm-alert-${notice.type} mb-3`}>
              {notice.text}
            </div>
          )}

          {view === "login" && (
            <>
              <div className="gm-tabs gm-login-tabs mb-4">
                <button
                  type="button"
                  className={`gm-tab${mode === "staff" ? " active" : ""}`}
                  onClick={() => switchMode("staff")}
                >
                  <PersonGear size={14} className="me-1" /> Staff
                </button>
                <button
                  type="button"
                  className={`gm-tab${mode === "driver" ? " active" : ""}`}
                  onClick={() => switchMode("driver")}
                >
                  <PersonBadge size={14} className="me-1" /> Driver
                </button>
              </div>

              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">Username or email</label>
                  <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={
                      mode === "driver" ? "Driver username" : "Username or email"
                    }
                    autoComplete="username"
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                  />
                </div>

                <div className="text-end mb-3">
                  <button
                    type="button"
                    className="gm-link-btn"
                    onClick={() => go("forgot")}
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="btn gm-btn-gold w-100"
                  disabled={loading}
                >
                  {loading ? "Signing in…" : "Login"}
                </button>
              </form>

              {mode === "staff" && config.googleClientId && (
                <>
                  <div className="gm-divider">or</div>
                  <GoogleButton
                    clientId={config.googleClientId}
                    onCredential={handleGoogle}
                  />
                </>
              )}

              {mode === "staff" && (
                <p
                  className="text-center mt-4 mb-0 gm-muted"
                  style={{ fontSize: "0.85rem" }}
                >
                  New to GoMate?{" "}
                  <button
                    type="button"
                    className="gm-link-btn"
                    onClick={() => go("signup")}
                  >
                    Create an account
                  </button>
                </p>
              )}
            </>
          )}

          {view === "signup" && (
            <>
              <form onSubmit={handleSignup}>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.trim())}
                    placeholder="Choose a username"
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="row g-2 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label">Password</label>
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
                  <div className="col-sm-6">
                    <label className="form-label">Confirm</label>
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
                </div>

                <button
                  type="submit"
                  className="btn gm-btn-gold w-100"
                  disabled={loading}
                >
                  {loading ? "Creating account…" : "Create account"}
                </button>
              </form>

              {config.googleClientId && (
                <>
                  <div className="gm-divider">or</div>
                  <GoogleButton
                    clientId={config.googleClientId}
                    onCredential={handleGoogle}
                    text="signup_with"
                  />
                </>
              )}

              <p
                className="gm-muted text-center mt-3 mb-0"
                style={{ fontSize: "0.78rem" }}
              >
                New accounts are reviewed by an admin before they can sign in.
              </p>
              <p
                className="text-center mt-3 mb-0 gm-muted"
                style={{ fontSize: "0.85rem" }}
              >
                Already have an account?{" "}
                <button
                  type="button"
                  className="gm-link-btn"
                  onClick={() => go("login")}
                >
                  Sign in
                </button>
              </p>
            </>
          )}

          {view === "forgot" && (
            <>
              <form onSubmit={handleForgot}>
                <p className="gm-muted" style={{ fontSize: "0.85rem" }}>
                  Enter the email address on your account and we will send you a
                  link to choose a new password.
                </p>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn gm-btn-gold w-100"
                  disabled={loading}
                >
                  {loading ? "Sending…" : "Send reset link"}
                </button>
              </form>
              <div className="text-center mt-3">
                <button
                  type="button"
                  className="gm-link-btn"
                  onClick={() => go("login")}
                >
                  <ArrowLeft size={12} className="me-1" />
                  Back to sign in
                </button>
              </div>
            </>
          )}
        </div>
        </div>

        {/* Right Side - Image (hidden on phones) */}
        <div className="col-md-6 col-lg-5 d-none d-md-block">
          <img
            src="https://thumbs.dreamstime.com/b/geotag-sign-asphalt-road-vector-icon-get-taxi-moving-logo-178986617.jpg"
            alt="Taxi"
            className="gm-login-image"
          />
        </div>
      </div>
      </div>
    </div>

    // <div>
    //   <form onSubmit={handleSubmit}>
    //     <label>username</label>
    //     <input
    //       type="text"
    //       value={username}
    //       onChange={(e) => setUsername(e.target.value)}
    //     />
    //     <input
    //       type="password"
    //       value={password}
    //       onChange={(e) => setPassword(e.target.value)}
    //     />
    //     <button type="submit">Login</button>
    //   </form>
    // </div>
  );
};
export default Login;
