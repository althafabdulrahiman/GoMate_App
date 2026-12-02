import { createContext, useState } from "react";
const LoginContext = createContext();

const SESSION_KEY = "gomateSession";

// Read the saved session, dropping it if the JWT has expired.
const loadSession = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!saved?.token) return null;
    const payload = JSON.parse(atob(saved.token.split(".")[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return saved;
  } catch {
    return null;
  }
};

const UserContext = ({ children }) => {
  const initial = loadSession();

  const [token, setToken] = useState(initial?.token || "");
  const [role, setRole] = useState(initial?.role || "");
  const [username, setUsername] = useState(initial?.username || "");
  const [driverId, setDriverId] = useState(initial?.driverId || null);
  const [loadData, setLoadData] = useState(Boolean(initial));
  const [driverStatus, setDriverStatus] = useState("Active");

  const isAdmin = role === "admin";
  const isDriver = role === "driver";

  // Called after a successful /auth/login
  const login = (session) => {
    setToken(session.token);
    setRole(session.role);
    setUsername(session.username);
    setDriverId(session.driverId || null);
    setLoadData(true);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      /* storage unavailable: session lasts until refresh */
    }
  };

  const logout = () => {
    setToken("");
    setRole("");
    setUsername("");
    setDriverId(null);
    setLoadData(false);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  };

  // Kept for older components that still call this; role now comes from the server.
  const setIsAdmin = () => {};

  return (
    <div>
      <LoginContext.Provider
        value={{
          token,
          setToken,
          loadData,
          setLoadData,
          role,
          username,
          driverId,
          isAdmin,
          isDriver,
          setIsAdmin,
          login,
          logout,
          driverStatus,
          setDriverStatus,
        }}
      >
        {children}
      </LoginContext.Provider>
    </div>
  );
};

export { UserContext, LoginContext };
