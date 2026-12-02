import { useContext, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const AddOrder = () => {
  const { token } = useContext(LoginContext);
  const [startLocation, setStartLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [passengersCount, setPassengersCount] = useState("");
  const [goodsWeight, setGoodsWeight] = useState("");
  const [distance, setDistance] = useState("");
  const [purpose, setPurpose] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = `${API_URL}/orders/add`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          StartLocation: startLocation,
          DropLocation: dropLocation,
          StartDate: startDate,
          EndDate: endDate,
          ServiceType: serviceType,
          PassengersCount: passengersCount ||0,
          GoodsWeight: goodsWeight ||0,
          Distance: distance,
          Purpose: purpose,
          Status: status,
        }),
      });

      const data = await res.json();
      console.log("inserted Order:", data);

      navigate("/orders");
    } catch (error) {
      alert(`error:${error.message}`);
    }
  };
  const today = new Date();
  const minDate = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return (
    <div className="p-4 gm-card gm-form-card">
      <div className="gm-form-header">
          <h5>Add Order</h5>
          <p>Create a new trip order.</p>
        </div>
      <form className="gm-form-grid" onSubmit={handleSubmit}>
        <div className="gm-field">
            <label className="gm-label">Start Location</label>
            <input
          className="form-control"
          type="text"
          value={startLocation}
          onChange={(e) => setStartLocation(e.target.value)}
          placeholder="Start Location"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Drop Location</label>
            <input
          className="form-control"
          type="text"
          value={dropLocation}
          onChange={(e) => setDropLocation(e.target.value)}
          placeholder="Drop Location"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Start Date</label>
            <input
          className="form-control"
          type="date"
          value={startDate ?? ""}
          onChange={(e) => setStartDate(e.target.value)}
          min={minDate}
          placeholder="Start Date"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">End Date</label>
            <input
          className="form-control"
          type="date"
          value={endDate ?? ""}
          onChange={(e) => setEndDate(e.target.value)}
          min={startDate || minDate}
          placeholder="End Date"
          required
        />
          </div>

        {/* <input
        className="form-control form-control-sm mb-2"
        type="text"
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
        placeholder="Service Type"
      /> */}
        <div className="gm-field">
            <label className="gm-label">Field</label>
            <select
          className="form-select"
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          required
        >
          <option value="">Select Service Type</option>
          <option value="Passenger">Passenger</option>
          <option value="Goods">Goods</option>
          <option value="PassengerWithGoods">Passenger With Goods</option>
        </select>
          </div>

        {(serviceType === "Passenger" ||
          serviceType === "PassengerWithGoods") && (
          <div className="gm-field">
            <label className="gm-label">Passengers</label>
            <input
            className="form-control"
            type="number"
            value={passengersCount ?? ""}
            onChange={(e) => setPassengersCount(e.target.value)}
            placeholder="Passengers Count"
            required
          />
          </div>
        )}
        {(serviceType === "Goods" || serviceType === "PassengerWithGoods") && (
          <div className="gm-field">
            <label className="gm-label">Goods Weight (t)</label>
            <input
            className="form-control"
            type="number"
            value={goodsWeight ?? ""}
            onChange={(e) => setGoodsWeight(e.target.value)}
            placeholder="Goods Weight (in tons)"
            required
          />
          </div>
        )}

        <div className="gm-field">
            <label className="gm-label">Distance (km)</label>
            <input
          className="form-control"
          type="number"
          value={distance ?? ""}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="Distance (in KM)"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Purpose</label>
            <input
          className="form-control"
          type="text"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Purpose"
          required
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">Field</label>
            <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        >
          <option value="">Select Status</option>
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
          type="submit"
          // onClick={handleSubmit}
        >
          Save
        </button>
          </div>
      </form>
    </div>
  );
};
export default AddOrder;
