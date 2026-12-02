import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { API_URL } from "../../config";

const UpdateDriver = () => {
  const location = useLocation();
  const id = location.state?.id;

  const navigate = useNavigate();

  const { token } = useContext(LoginContext);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [license, setLicence] = useState("");
  const [perDayRate, setPerDayRate] = useState("");
  const [overtimeRate, setOvertimeRate] = useState("");
  const [status, setStatus] = useState("");

  const [driverData, setDriverData] = useState({});

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const url = `${API_URL}/drivers/get?id=${id}`;
        const res = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        console.log("update data:", data.data);
        setDriverData(data.data);
      } catch (error) {
        alert(`error:${error.message}`);
      }
    };
    fetchDrivers();
  }, [id]);

  useEffect(() => {
    if (driverData.Name) {
      setName(driverData.Name);
    }
    if (driverData.Mobile) {
      setMobile(driverData.Mobile);
    }
    if (driverData.License) {
      setLicence(driverData.License);
    }
    if (driverData.PerDayRate) {
      setPerDayRate(driverData.PerDayRate);
    }
    if (driverData.OvertimeRate) {
      setOvertimeRate(driverData.OvertimeRate);
    }
    if (driverData.Status) {
      setStatus(driverData.Status);
    }
  }, [driverData]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const url = `${API_URL}/drivers/update?id=${id}`;
    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        Name: name || driverData.Name,
        Mobile: mobile || driverData.Mobile,
        PerDayRate: perDayRate || driverData.PerDayRate,
        OvertimeRate: overtimeRate || driverData.OvertimeRate,
        License: license || driverData.License,
        Status: status || driverData.Status,
      }),
    });

    const data = await res.json();
    console.log("after updation:", data);
    navigate("/drivers");
  };

  return (
    <div>
      <div className="p-4 gm-card gm-form-card">
        <div className="gm-form-header">
          <h5>Update Driver</h5>
          <p>Edit this driver's details.</p>
        </div>
        <div className="gm-form-grid">

        <div className="gm-field">
            <label className="gm-label">Name</label>
            <input
          className="form-control"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Mobile</label>
            <input
          className="form-control"
          type="number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Mobile"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">License Type</label>
            <select
          className="form-select"
          value={license}
          onChange={(e) => setLicence(e.target.value)}
          required
        >
          <option value="" disabled>
            License Type
          </option>
          <option value="LMV">LMV</option>
          <option value="HMV">HMV</option>
        </select>
          </div>

        <div className="gm-field">
            <label className="gm-label">Per Day Rate</label>
            <input
          className="form-control"
          type="number"
          value={perDayRate}
          onChange={(e) => setPerDayRate(e.target.value)}
          placeholder="Per Day Rate"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Overtime Rate</label>
            <input
          className="form-control"
          type="number"
          value={overtimeRate}
          onChange={(e) => setOvertimeRate(e.target.value)}
          placeholder="Overtime Rate"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Status</label>
            <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        >
          <option value="" disabled>
            Status
          </option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
          </div>

        <div className="gm-form-actions">
            <button
              type="button"
              className="gm-btn-outline"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>
            <button
          className="btn gm-btn-gold px-4"
          onClick={handleUpdate}
        >
          Update
        </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UpdateDriver;
