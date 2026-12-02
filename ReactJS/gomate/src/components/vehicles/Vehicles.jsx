import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import VehiclesData from "./VehiclesData";
import TableToolbar from "../common/TableToolbar";
import { API_URL } from "../../config";

const Vehicles = () => {
  const { token, isAdmin } = useContext(LoginContext);
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      const url = `${API_URL}/vehicles/get`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("data:", dt.data);
      setVehicles(dt.data);
    };
    fetchData();
  }, []);

  const handleAdd = () => {
    navigate("/addVehicle");
  };

  const handleOnDelete = (deletedId) => {
    setVehicles((prev) => prev.filter((dr) => dr._id !== deletedId));
  };

  const statuses = [
    "All",
    ...new Set(vehicles.map((v) => v.Status).filter(Boolean)),
  ];

  const query = search.trim().toLowerCase();
  const filteredVehicles = vehicles.filter((v) => {
    const matchesStatus = statusFilter === "All" || v.Status === statusFilter;
    const matchesSearch =
      !query ||
      [v.Name, v.RegistrationNumber, v.Type, v.Model, v.Purpose]
        .filter((x) => x != null)
        .some((x) => String(x).toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  });

  const columnCount = isAdmin ? 8 : 7;

  return (
    <div className="container gm-page">
      <div className="gm-page-header">
        <div>
          <h1 className="gm-page-title">Vehicles</h1>
          <p className="gm-page-subtitle">
            Your fleet, capacities and per-kilometre rates
          </p>
        </div>
        {isAdmin && (
          <button onClick={handleAdd} className="btn btn-warning">
            + Add Vehicle
          </button>
        )}
      </div>

      <div className="gm-table-card">
        <TableToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search by name, registration or type"
          statuses={statuses}
          status={statusFilter}
          onStatus={setStatusFilter}
        />

        <div className="table-responsive">
          <table className="gm-table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Type</th>
                <th>Purpose</th>
                <th className="gm-num">Passengers</th>
                <th className="gm-num">Goods (t)</th>
                <th className="gm-num">Rate / km</th>
                <th>Status</th>
                {isAdmin && <th className="gm-actions-col">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.length === 0 ? (
                <tr className="gm-table-empty">
                  <td colSpan={columnCount}>
                    {vehicles.length === 0
                      ? "No vehicles yet."
                      : "No vehicles match your search."}
                  </td>
                </tr>
              ) : (
                filteredVehicles.map((vehicle) => (
                  <VehiclesData
                    key={vehicle._id}
                    vehicle={vehicle}
                    handleOnDelete={handleOnDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="gm-table-footer">
          <span>
            Showing {filteredVehicles.length} of {vehicles.length} vehicles
          </span>
        </div>
      </div>
    </div>
  );
};
export default Vehicles;
