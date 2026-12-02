import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import DriversData from "./DriversData";
import TableToolbar from "../common/TableToolbar";
import { API_URL } from "../../config";

const Drivers = () => {
  const { token, isAdmin } = useContext(LoginContext);
  const [drivers, setDrivers] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  // driverId -> login username (admin only)
  const [accounts, setAccounts] = useState({});

  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      const url = `${API_URL}/drivers/get`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("data:", dt.data);
      setDrivers(dt.data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    const fetchAccounts = async () => {
      try {
        const res = await fetch(`${API_URL}/auth/driverAccounts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return;
        const dt = await res.json();
        const map = {};
        (dt.data || []).forEach((a) => {
          map[a.driver] = a.username;
        });
        setAccounts(map);
      } catch {
        /* login column just stays empty */
      }
    };
    fetchAccounts();
  }, [isAdmin, token]);

  const handleAccountChange = (driverId, username) => {
    setAccounts((prev) => {
      const next = { ...prev };
      if (username) next[driverId] = username;
      else delete next[driverId];
      return next;
    });
  };

  const handleAdd = () => {
    navigate("/addDriver");
  };

  const handleOnDelete = (deletedId) => {
    setDrivers((prev) => prev.filter((dr) => dr._id !== deletedId));
  };

  const statuses = [
    "All",
    ...new Set(drivers.map((d) => d.Status).filter(Boolean)),
  ];

  const query = search.trim().toLowerCase();
  const filteredDrivers = drivers.filter((d) => {
    const matchesStatus = statusFilter === "All" || d.Status === statusFilter;
    const matchesSearch =
      !query ||
      [d.Name, d.Mobile, d.License]
        .filter((v) => v != null)
        .some((v) => String(v).toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container gm-page">
      <div className="gm-page-header">
        <div>
          <h1 className="gm-page-title">Drivers</h1>
          <p className="gm-page-subtitle">
            Manage your drivers, licenses and rates
          </p>
        </div>
        {isAdmin && (
          <button onClick={handleAdd} className="btn btn-warning">
            + Add Driver
          </button>
        )}
      </div>

      <div className="gm-table-card">
        <TableToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search by name, mobile or license"
          statuses={statuses}
          status={statusFilter}
          onStatus={setStatusFilter}
        />

        <div className="table-responsive">
          <table className="gm-table">
            <thead>
              <tr>
                <th>Driver</th>
                <th>License</th>
                <th className="gm-num">Per Day Rate</th>
                <th className="gm-num">Overtime Rate</th>
                <th>Status</th>
                {isAdmin && <th>Login</th>}
                {isAdmin && <th className="gm-actions-col">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredDrivers.length === 0 ? (
                <tr className="gm-table-empty">
                  <td colSpan={isAdmin ? 7 : 5}>
                    {drivers.length === 0
                      ? "No drivers yet."
                      : "No drivers match your search."}
                  </td>
                </tr>
              ) : (
                filteredDrivers.map((driver) => (
                  <DriversData
                    key={driver._id}
                    driver={driver}
                    handleOnDelete={handleOnDelete}
                    account={accounts[driver._id]}
                    onAccountChange={handleAccountChange}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="gm-table-footer">
          <span>
            Showing {filteredDrivers.length} of {drivers.length} drivers
          </span>
        </div>
      </div>
    </div>
  );
};
export default Drivers;
