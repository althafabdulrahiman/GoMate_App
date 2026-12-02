import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import OrdersData from "./OrdersData";
import TableToolbar from "../common/TableToolbar";
import { API_URL } from "../../config";

const Orders = () => {
  const { token } = useContext(LoginContext);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      const url = `${API_URL}/orders/get`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("data:", dt.data);
      setOrders(dt.data);
    };
    fetchData();
  }, []);

  const handleAdd = () => {
    navigate("/addOrder");
  };

  const handleOnDelete = (deletedId) => {
    setOrders((prev) => prev.filter((dr) => dr._id !== deletedId));
  };

  const statuses = [
    "All",
    ...new Set(orders.map((o) => o.Status).filter(Boolean)),
  ];

  const query = search.trim().toLowerCase();
  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === "All" || o.Status === statusFilter;
    const matchesSearch =
      !query ||
      [o.StartLocation, o.DropLocation, o.ServiceType, o.Purpose]
        .filter((x) => x != null)
        .some((x) => String(x).toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container gm-page">
      <div className="gm-page-header">
        <div>
          <h1 className="gm-page-title">Orders</h1>
          <p className="gm-page-subtitle">
            Trips, schedules and load details
          </p>
        </div>
        <button onClick={handleAdd} className="btn btn-warning">
          + Add Order
        </button>
      </div>

      <div className="gm-table-card">
        <TableToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search by location, service or purpose"
          statuses={statuses}
          status={statusFilter}
          onStatus={setStatusFilter}
        />

        <div className="table-responsive">
          <table className="gm-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Schedule</th>
                <th>Service</th>
                <th className="gm-num">Passengers</th>
                <th className="gm-num">Goods (t)</th>
                <th className="gm-num">Distance</th>
                <th>Purpose</th>
                <th>Status</th>
                <th className="gm-actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr className="gm-table-empty">
                  <td colSpan={9}>
                    {orders.length === 0
                      ? "No orders yet."
                      : "No orders match your search."}
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <OrdersData
                    key={order._id}
                    order={order}
                    handleOnDelete={handleOnDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="gm-table-footer">
          <span>
            Showing {filteredOrders.length} of {orders.length} orders
          </span>
        </div>
      </div>
    </div>
  );
};
export default Orders;
