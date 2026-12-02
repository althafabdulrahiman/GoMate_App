import { useContext, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const AddDriver = () => {
  const { token } = useContext(LoginContext);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [license, setLicence] = useState("");
  const [perDayRate, setPerDayRate] = useState("");
  const [overtimeRate, setOvertimeRate] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = `${API_URL}/drivers/add`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          Name: name,
          Mobile: mobile,
          PerDayRate: perDayRate,
          OvertimeRate: overtimeRate,
          License: license,
          Status: status,
        }),
      });

      const data = await res.json();
      console.log("inserted driver:", data);

      navigate("/drivers");
    } catch (error) {
      alert(`error:${error.message}`);
    }
  };

  return (
    <div>
      <div className="p-4 gm-card gm-form-card">
        <div className="gm-form-header">
          <h5>Add Driver</h5>
          <p>Add a new driver to your team.</p>
        </div>
        <form className="gm-form-grid" onSubmit={handleSubmit}>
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
            // onClick={handleSubmit}
            type="submit"
          >
            Save
          </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddDriver;
