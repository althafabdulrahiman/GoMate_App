import { useContext } from "react";
import { LoginContext } from "../../context/UserContext";
import { PencilSquare, Trash, CarFrontFill } from "react-bootstrap-icons";
import StatusBadge from "../common/StatusBadge";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const VehiclesData = ({ vehicle, handleOnDelete }) => {
  const { token, isAdmin } = useContext(LoginContext);

  const navigate = useNavigate();

  const handleRemove = async () => {
    try {
      const confirm = window.confirm("are you sure");

      if (!confirm) {
        return;
      }
      console.log("vehicle Id:", vehicle._id);
      const url = `${API_URL}/vehicles/delete?id=${vehicle._id}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log("deleted vehicle data:", data.data);
      handleOnDelete(vehicle._id);
    } catch (error) {
      alert("error:", error.message);
    }
  };

  const handleUpdate = (e) => {
    console.log("updateID:", vehicle._id);
    navigate("/updateVehicle", { state: { id: vehicle._id } });
  };

  return (
    <tr>
      <td>
        <div className="gm-cell-main">
          <div className="gm-avatar gm-avatar-outline">
            <CarFrontFill size={14} />
          </div>
          <div>
            <div className="gm-cell-title">
              {vehicle.Name}
              {vehicle.Model && (
                <span className="gm-muted fw-normal"> · {vehicle.Model}</span>
              )}
            </div>
            <div className="gm-cell-sub">
              {vehicle.RegistrationNumber || "—"}
            </div>
          </div>
        </div>
      </td>
      <td>
        {vehicle.Type ? (
          <span className="gm-tag">{vehicle.Type}</span>
        ) : (
          <span className="gm-muted">—</span>
        )}
      </td>
      <td>{vehicle.Purpose || <span className="gm-muted">—</span>}</td>
      <td className="gm-num">{vehicle.PassengerCapacity ?? 0}</td>
      <td className="gm-num">{vehicle.GoodsCapacity ?? 0}</td>
      <td className="gm-num">
        {Number(vehicle.PerKilometerRate ?? 0).toLocaleString()}
      </td>
      <td>
        <StatusBadge status={vehicle.Status} />
      </td>
      {isAdmin && (
        <td className="gm-actions-col">
          <div className="gm-row-actions">
            <button
              onClick={handleUpdate}
              className="gm-action-btn"
              title="Edit vehicle"
            >
              <PencilSquare size={14} />
            </button>
            <button
              onClick={handleRemove}
              className="gm-action-btn danger"
              title="Delete vehicle"
            >
              <Trash size={14} />
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};
export default VehiclesData;
