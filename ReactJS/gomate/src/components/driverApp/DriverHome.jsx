import { useContext, useEffect, useState } from "react";
import {
  GeoAltFill,
  Calendar3,
  SignpostSplit,
  CarFrontFill,
  PeopleFill,
  BoxSeam,
  Inbox,
} from "react-bootstrap-icons";
import { LoginContext } from "../../context/UserContext";
import { API_URL } from "../../config";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const dayStart = (value) => new Date(value).setHours(0, 0, 0, 0);

// "today" (trip runs today), "upcoming" or "past"
const tripPhase = (order) => {
  const today = dayStart(new Date());
  if (dayStart(order.EndDate) < today) return "past";
  if (dayStart(order.StartDate) > today) return "upcoming";
  return "today";
};

const PHASE_BADGE = {
  today: <span className="gm-badge gm-badge-success">On trip today</span>,
  upcoming: <span className="gm-badge gm-badge-gold">Upcoming</span>,
  past: <span className="gm-badge gm-badge-muted">Completed</span>,
};

const DriverHome = () => {
  const { token, username, logout } = useContext(LoginContext);
  const [driver, setDriver] = useState(null);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("upcoming");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyTrips = async () => {
      try {
        const res = await fetch(`${API_URL}/orders/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401 || res.status === 403) {
          logout();
          return;
        }
        const dt = await res.json();
        if (!res.ok) throw new Error(dt.message || "Could not load trips");
        setDriver(dt.data.driver);
        setOrders(dt.data.orders || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMyTrips();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const withPhase = orders.map((o) => ({ ...o, phase: tripPhase(o) }));
  const active = withPhase.filter((o) => o.phase !== "past");
  const past = withPhase.filter((o) => o.phase === "past").reverse();
  const todayCount = withPhase.filter((o) => o.phase === "today").length;
  const shown = tab === "upcoming" ? active : past;

  return (
    <div className="container gm-page">
      <div className="gm-page-header">
        <div>
          <h1 className="gm-page-title">
            Hi, {driver?.Name || username}!
          </h1>
          <p className="gm-page-subtitle">
            Here are the trips assigned to you.
          </p>
        </div>
        {driver?.License && (
          <span className="gm-tag">{driver.License} license</span>
        )}
      </div>

      <div className="gm-stat-row">
        <div className="gm-stat-card">
          <span>On trip today</span>
          <strong>{todayCount}</strong>
        </div>
        <div className="gm-stat-card">
          <span>Upcoming</span>
          <strong>{active.length - todayCount}</strong>
        </div>
        <div className="gm-stat-card">
          <span>Completed</span>
          <strong>{past.length}</strong>
        </div>
      </div>

      <div className="gm-table-card">
        <div className="gm-table-toolbar">
          <div className="gm-tabs">
            <button
              type="button"
              className={`gm-tab${tab === "upcoming" ? " active" : ""}`}
              onClick={() => setTab("upcoming")}
            >
              Current &amp; upcoming ({active.length})
            </button>
            <button
              type="button"
              className={`gm-tab${tab === "past" ? " active" : ""}`}
              onClick={() => setTab("past")}
            >
              Past ({past.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="gm-empty" style={{ minHeight: 220 }}>
            Loading your trips…
          </div>
        ) : error ? (
          <div className="gm-empty" style={{ minHeight: 220, color: "#ff8a86" }}>
            {error}
          </div>
        ) : shown.length === 0 ? (
          <div className="gm-empty" style={{ minHeight: 220 }}>
            <Inbox size={34} />
            {tab === "upcoming"
              ? "No upcoming trips assigned to you."
              : "No completed trips yet."}
          </div>
        ) : (
          <div className="gm-trip-grid">
            {shown.map((order) => (
              <div
                key={order._id}
                className={`gm-order-card${
                  order.phase === "past" ? " is-past" : " is-assigned"
                }`}
              >
                <div className="gm-order-top">
                  {PHASE_BADGE[order.phase]}
                  {order.ServiceType && (
                    <span className="gm-tag">{order.ServiceType}</span>
                  )}
                </div>

                <div className="gm-route">
                  <div className="gm-route-stop">
                    <GeoAltFill size={14} className="gm-gold-text" />
                    <span>{order.StartLocation}</span>
                  </div>
                  <div className="gm-route-line" />
                  <div className="gm-route-stop">
                    <GeoAltFill
                      size={14}
                      style={{ color: "var(--gm-text-muted)" }}
                    />
                    <span>{order.DropLocation}</span>
                  </div>
                </div>

                <div className="gm-order-meta">
                  <span>
                    <Calendar3 size={11} /> {formatDate(order.StartDate)}
                  </span>
                  <span>to {formatDate(order.EndDate)}</span>
                  {order.Distance != null && (
                    <span>
                      <SignpostSplit size={11} /> {order.Distance} km
                    </span>
                  )}
                </div>

                <div className={`gm-slot${order.Vehicle ? "" : " is-empty"}`}>
                  <CarFrontFill size={15} className="gm-slot-icon" />
                  <div className="gm-slot-value">
                    <div className="gm-slot-label">Vehicle</div>
                    <div>
                      {order.Vehicle
                        ? `${order.Vehicle.Name}${
                            order.Vehicle.RegistrationNumber
                              ? ` · ${order.Vehicle.RegistrationNumber}`
                              : ""
                          }`
                        : "Not assigned yet"}
                    </div>
                  </div>
                </div>

                <div className="gm-order-meta">
                  {order.PassengersCount > 0 && (
                    <span>
                      <PeopleFill size={11} /> {order.PassengersCount} passengers
                    </span>
                  )}
                  {order.GoodsWeight > 0 && (
                    <span>
                      <BoxSeam size={11} /> {order.GoodsWeight} t goods
                    </span>
                  )}
                </div>

                {order.Purpose && (
                  <div className="gm-order-total">
                    Purpose
                    <span style={{ color: "var(--gm-text)", textTransform: "none" }}>
                      {order.Purpose}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverHome;
