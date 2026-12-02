import { useContext, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { PencilSquare, Trash, KeyFill, XLg } from "react-bootstrap-icons";
import DriverLoginModal from "./DriverLoginModal";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";
import { API_URL } from "../../config";

const DriversData = ({ driver, handleOnDelete, account, onAccountChange }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { token, isAdmin, driverStatus } = useContext(LoginContext);

  const navigate = useNavigate();

  const handleRemove = async () => {
    try {
      const confirm = window.confirm("are you sure");

      if (!confirm) {
        return;
      }
      console.log("driver Id:", driver._id);
      const url = `${API_URL}/drivers/delete?id=${driver._id}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log("deleted data:", data.data);
      handleOnDelete(driver._id);
      onAccountChange?.(driver._id, null);
    } catch (error) {
      alert("error:", error.message);
    }
  };

  const handleUpdate = (e) => {
    console.log("updateID:", driver._id);
    navigate("/updateDriver", { state: { id: driver._id } });
  };

  const initials = (driver.Name || "?")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const removeLogin = async () => {
    if (!window.confirm(`Remove the login "${account}" for ${driver.Name}?`))
      return;
    try {
      const res = await fetch(
        `${API_URL}/auth/driverAccount?driverId=${driver._id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error("Could not remove login");
      onAccountChange(driver._id, null);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <tr>
      <td>
        <div className="gm-cell-main">
          <div className="gm-avatar">{initials}</div>
          <div>
            <div className="gm-cell-title">{driver.Name}</div>
            <div className="gm-cell-sub">{driver.Mobile || "—"}</div>
          </div>
        </div>
      </td>
      <td>
        {driver.License ? (
          <span className="gm-tag">{driver.License}</span>
        ) : (
          <span className="gm-muted">—</span>
        )}
      </td>
      <td className="gm-num">
        {Number(driver.PerDayRate ?? 0).toLocaleString()}
        <span className="gm-muted"> / day</span>
      </td>
      <td className="gm-num">
        {Number(driver.OvertimeRate ?? 0).toLocaleString()}
        <span className="gm-muted"> / hr</span>
      </td>
      <td>
        <StatusBadge status={driver.Status} />
      </td>
      {isAdmin && (
        <td>
          {account ? (
            <span className="gm-login-cell">
              <span className="gm-tag">
                <KeyFill size={10} className="me-1" />
                {account}
              </span>
              <button
                onClick={removeLogin}
                className="gm-action-btn danger gm-action-btn-sm"
                title="Remove login"
              >
                <XLg size={10} />
              </button>
            </span>
          ) : (
            <button
              className="gm-btn-outline gm-btn-xs"
              onClick={() => setShowLoginModal(true)}
            >
              Create login
            </button>
          )}
          {showLoginModal && (
            <DriverLoginModal
              driver={driver}
              onClose={() => setShowLoginModal(false)}
              onCreated={(acc) => {
                onAccountChange(driver._id, acc.username);
                setShowLoginModal(false);
              }}
            />
          )}
        </td>
      )}
      {isAdmin && (
        <td className="gm-actions-col">
          <div className="gm-row-actions">
            <button
              onClick={handleUpdate}
              className="gm-action-btn"
              title="Edit driver"
            >
              <PencilSquare size={14} />
            </button>
            <button
              onClick={handleRemove}
              className="gm-action-btn danger"
              title="Delete driver"
            >
              <Trash size={14} />
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};
export default DriversData;
