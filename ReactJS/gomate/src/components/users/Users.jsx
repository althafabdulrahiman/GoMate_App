import { useContext, useEffect, useState } from "react";
import { CheckLg, Envelope, Google, Trash, XLg } from "react-bootstrap-icons";
import { LoginContext } from "../../context/UserContext";
import TableToolbar from "../common/TableToolbar";
import { API_URL } from "../../config";

const API = `${API_URL}/auth/users`;

// Admin page: approve new sign-ups, change roles, set emails, remove accounts.
const Users = () => {
  const { token, username: me } = useContext(LoginContext);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const load = async () => {
    try {
      const res = await fetch(API, { headers: authHeaders });
      const dt = await res.json();
      if (!res.ok) throw new Error(dt.message || "Could not load users");
      setUsers(dt.data || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const update = async (user, changes) => {
    setError("");
    try {
      const res = await fetch(`${API}/${user._id}`, {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify(changes),
      });
      const dt = await res.json();
      if (!res.ok) throw new Error(dt.message || "Update failed");
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, ...changes } : u))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (user, verb = "Delete") => {
    if (!window.confirm(`${verb} the account "${user.username}"?`)) return;
    setError("");
    try {
      const res = await fetch(`${API}/${user._id}`, {
        method: "DELETE",
        headers: authHeaders,
      });
      const dt = await res.json();
      if (!res.ok) throw new Error(dt.message || "Delete failed");
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const editEmail = (user) => {
    const value = window.prompt(
      `Email for ${user.username} (used for password reset):`,
      user.email || ""
    );
    if (value === null) return;
    update(user, { email: value.trim().toLowerCase() || null });
  };

  const statusOf = (u) => (u.approved ? "Approved" : "Pending");
  const pendingCount = users.filter((u) => !u.approved).length;

  const query = search.trim().toLowerCase();
  const filtered = users.filter((u) => {
    const matchesStatus = statusFilter === "All" || statusOf(u) === statusFilter;
    const matchesSearch =
      !query ||
      [u.username, u.email]
        .filter(Boolean)
        .some((v) => v.toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container gm-page">
      <div className="gm-page-header">
        <div>
          <h1 className="gm-page-title">Users</h1>
          <p className="gm-page-subtitle">
            Staff and admin accounts.{" "}
            {pendingCount > 0 && (
              <span className="gm-gold-text">
                {pendingCount} waiting for approval.
              </span>
            )}
          </p>
        </div>
      </div>

      {error && <div className="gm-alert gm-alert-error mb-3">{error}</div>}

      <div className="gm-table-card">
        <TableToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search by username or email"
          statuses={["All", "Pending", "Approved"]}
          status={statusFilter}
          onStatus={setStatusFilter}
        />

        <div className="table-responsive">
          <table className="gm-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Sign-in</th>
                <th>Role</th>
                <th>Status</th>
                <th className="gm-actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr className="gm-table-empty">
                  <td colSpan={5}>No users match.</td>
                </tr>
              ) : (
                filtered.map((u) => {
                  const isMe = u.username === me;
                  return (
                    <tr key={u._id}>
                      <td>
                        <div className="gm-cell-main">
                          <div className="gm-avatar">
                            {u.username.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="gm-cell-title">
                              {u.username}
                              {isMe && <span className="gm-muted fw-normal"> (you)</span>}
                            </div>
                            <div className="gm-cell-sub">
                              {u.email || <em>No email</em>}
                              <button
                                className="gm-link-btn ms-2"
                                onClick={() => editEmail(u)}
                                title="Set email"
                              >
                                <Envelope size={11} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {u.google ? (
                          <span className="gm-tag">
                            <Google size={10} className="me-1" />
                            Google
                          </span>
                        ) : (
                          <span className="gm-muted">Password</span>
                        )}
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm gm-role-select"
                          value={u.role}
                          disabled={isMe}
                          onChange={(e) => update(u, { role: e.target.value })}
                        >
                          <option value="user">Staff</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>
                        <span
                          className={`gm-status ${
                            u.approved ? "gm-status-success" : "gm-status-warning"
                          }`}
                        >
                          <span className="gm-status-dot" />
                          {statusOf(u)}
                        </span>
                      </td>
                      <td className="gm-actions-col">
                        <div className="gm-row-actions">
                          {!u.approved ? (
                            <>
                              <button
                                className="btn gm-btn-gold btn-sm"
                                onClick={() => update(u, { approved: true })}
                              >
                                <CheckLg size={12} className="me-1" />
                                Approve
                              </button>
                              <button
                                className="gm-action-btn danger"
                                onClick={() => remove(u, "Reject and delete")}
                                title="Reject"
                              >
                                <XLg size={12} />
                              </button>
                            </>
                          ) : (
                            !isMe && (
                              <button
                                className="gm-action-btn danger"
                                onClick={() => remove(u)}
                                title="Delete account"
                              >
                                <Trash size={14} />
                              </button>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="gm-table-footer">
          <span>
            Showing {filtered.length} of {users.length} accounts · Driver logins
            are managed on the Drivers page
          </span>
        </div>
      </div>
    </div>
  );
};

export default Users;
