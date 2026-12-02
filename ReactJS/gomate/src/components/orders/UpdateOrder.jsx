import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { API_URL } from "../../config";

const UpdateOrder = () => {
  const location = useLocation();
  const id = location.state?.id;

  const navigate = useNavigate();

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

  const [orderData, setOrderData] = useState({});

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const url = `${API_URL}/orders/get?id=${id}`;
        const res = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        console.log("update vehicle data:", data.data);
        setOrderData(data.data);
      } catch (error) {
        alert(`error:${error.message}`);
      }
    };
    fetchOrder();
  }, [id]);

  useEffect(() => {
    if (orderData.StartLocation) {
      setStartLocation(orderData.StartLocation);
    }
    if (orderData.DropLocation) {
      setDropLocation(orderData.DropLocation);
    }
   if (orderData.StartDate) {
  setStartDate(new Date(orderData.StartDate).toISOString().split("T")[0]);
}
if (orderData.EndDate) {
  setEndDate(new Date(orderData.EndDate).toISOString().split("T")[0]);
}

    if (orderData.ServiceType) {
      setServiceType(orderData.ServiceType);
    }
    if (orderData.PassengersCount) {
      setPassengersCount(orderData.PassengersCount);
    }
    if (orderData.GoodsWeight) {
      setGoodsWeight(orderData.GoodsWeight);
    }
    if (orderData.Distance) {
      setDistance(orderData.Distance);
    }
    if (orderData.Purpose) {
      setPurpose(orderData.Purpose);
    }
    if (orderData.Status) {
      setStatus(orderData.Status);
    }
  }, [orderData]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const url = `${API_URL}/orders/update?id=${id}`;
    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        StartLocation: startLocation || orderData.StartLocation,
        DropLocation: dropLocation || orderData.DropLocation,
        StartDate: startDate || orderData.StartDate,
        EndDate: endDate || orderData.EndDate,
        ServiceType: serviceType || orderData.ServiceType,
        PassengersCount: passengersCount || orderData.PassengersCount,
        GoodsWeight: goodsWeight || orderData.GoodsWeight,
        Distance: distance || orderData.Distance,
        Purpose: purpose || orderData.Purpose,
        Status: status || orderData.Status,
      }),
    });

    const data = await res.json();
    console.log("after order updation:", data);
    navigate("/orders");
  };

  const today = new Date();
  const minDate = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  return (
    <div className="p-4 gm-card gm-form-card">
      <div className="gm-form-header">
          <h5>Update Order</h5>
          <p>Edit this order's details.</p>
        </div>
      <form className="gm-form-grid" onSubmit={handleUpdate}>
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
          placeholder="Start Date"
          min={minDate}
        />
          </div>

        <div className="gm-field">
            <label className="gm-label">End Date</label>
            <input
          className="form-control"
          type="date"
          value={endDate ?? ""}
          onChange={(e) => setEndDate(e.target.value)}
          placeholder="End Date"
          min={startDate ? new Date(startDate).toISOString().split("T")[0] : minDate}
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
            <label className="gm-label">Goods Weight</label>
            <input
            className="form-control"
            type="number"
            value={goodsWeight ?? ""}
            onChange={(e) => setGoodsWeight(e.target.value)}
            placeholder="Goods Weight"
            required
          />
          </div>
        )}
        <div className="gm-field">
            <label className="gm-label">Distance</label>
            <input
          className="form-control"
          type="number"
          value={distance ?? ""}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="Distance"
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
          // onClick={handleUpdate}
          type="submit"
        >
          Update
        </button>
          </div>
      </form>
    </div>
  );
};
export default UpdateOrder;
