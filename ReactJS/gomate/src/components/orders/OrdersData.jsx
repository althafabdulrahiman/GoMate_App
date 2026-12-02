import { useContext } from "react";
import { LoginContext } from "../../context/UserContext";
import { PencilSquare, Trash, ArrowRight } from "react-bootstrap-icons";
import StatusBadge from "../common/StatusBadge";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const OrdersData = ({ order, handleOnDelete }) => {
  const { token } = useContext(LoginContext);

  const navigate = useNavigate();

  const handleRemove = async () => {
    try {
      const confirm = window.confirm("are you sure");

      if (!confirm) {
        return;
      }
      console.log("vehicle Id:", order._id);
      const url = `${API_URL}/orders/delete?id=${order._id}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log("deleted order data:", data.data);
      handleOnDelete(order._id);
    } catch (error) {
      alert("error:", error.message);
    }
  };

  const handleUpdate = (e) => {
    console.log("updateID:", order._id);
    navigate("/updateOrder", { state: { id: order._id } });
  };

  const formatDate = (value) =>
    value
      ? new Date(value).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—";

  return (
    <tr>
      <td>
        <span className="gm-route-cell">
          {order.StartLocation || "—"}
          <ArrowRight size={12} />
          {order.DropLocation || "—"}
        </span>
      </td>
      <td>
        <div className="gm-cell-title" style={{ fontWeight: 500 }}>
          {formatDate(order.StartDate)}
        </div>
        <div className="gm-cell-sub">to {formatDate(order.EndDate)}</div>
      </td>
      <td>
        {order.ServiceType ? (
          <span className="gm-tag">{order.ServiceType}</span>
        ) : (
          <span className="gm-muted">—</span>
        )}
      </td>
      <td className="gm-num">{order.PassengersCount ?? 0}</td>
      <td className="gm-num">{order.GoodsWeight ?? 0}</td>
      <td className="gm-num">
        {Number(order.Distance ?? 0).toLocaleString()}
        <span className="gm-muted"> km</span>
      </td>
      <td>{order.Purpose || <span className="gm-muted">—</span>}</td>
      <td>
        <StatusBadge status={order.Status} />
      </td>
      <td className="gm-actions-col">
        <div className="gm-row-actions">
          <button
            onClick={handleUpdate}
            className="gm-action-btn"
            title="Edit order"
          >
            <PencilSquare size={14} />
          </button>
          <button
            onClick={handleRemove}
            className="gm-action-btn danger"
            title="Delete order"
          >
            <Trash size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
};
export default OrdersData;
