import { useContext, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const AddVehicle = () => {
  const { token } = useContext(LoginContext);
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [perKilometerRate, setPerKilometerRate] = useState("");
  const [type, setType] = useState("");
  const [passengerCapacity, setPassengerCapacity] = useState("");
  const [goodsCapacity, setGoodsCapacity] = useState("");
  const [purpose, setPurpose] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = `${API_URL}/vehicles/add`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          Name: name,
          Model: model,
          RegistrationNumber: registrationNumber,
          PerKilometerRate: perKilometerRate,
          Type: type,
          PassengerCapacity: passengerCapacity || 0,
          GoodsCapacity: goodsCapacity || 0,
          Purpose: purpose,
          Status: status,
        }),
      });

      const data = await res.json();
      console.log("inserted vehicle:", data);

      navigate("/vehicles");
    } catch (error) {
      alert(`error:${error.message}`);
    }
  };

  return (
    <div>
      <div className="p-4 gm-card gm-form-card">
        <div className="gm-form-header">
          <h5>Add Vehicle</h5>
          <p>Register a new vehicle in your fleet.</p>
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
            <label className="gm-label">Model</label>
            <input
            className="form-control"
            type="number"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Model"
            required
          />
          </div>

          <div className="gm-field">
            <label className="gm-label">Registration Number</label>
            <input
            className="form-control"
            type="text"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            placeholder="Reg. Number"
            required
          />
          </div>

          {/* <input
          className="form-control form-control-sm mb-2"
          type="text"
          value={type}
          onChange={(e) => setType(e.target.value)}
          placeholder="Type"
          required
        /> */}
          <div className="gm-field">
            <label className="gm-label">Type</label>
            <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="" disabled>
              Type
            </option>
            <option value="Car">Car</option>
            <option value="Pickup truck">Pickup truck</option>
            <option value="mini van">Mini Van</option>
            <option value="travaller">travaller</option>
            <option value="Bus">Bus</option>
            <option value="truck">truck</option>
          </select>
          </div>

          {/* <input
            className="form-control form-control-sm mb-2"
            type="text"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="Purpose"
            required
          /> */}

          <div className="gm-field">
            <label className="gm-label">Purpose</label>
            <select 
          value={purpose}
          onChange={(e)=>setPurpose(e.target.value)}
          required
            className="form-select"
          >
            <option value="" disabled>Select Purpose</option>
            <option value="Passenger">Passenger</option>
            <option value="Goods">Goods</option>
            <option value="PassengerWithgoods">PassengerWithGoods</option>

            </select>
          </div>
            {(purpose === "Passenger" || purpose === "PassengerWithgoods") && (<div className="gm-field">
            <label className="gm-label">Passenger Capacity</label>
            <input
            className="form-control"
            type="number"
            value={passengerCapacity ?? ""}
            onChange={(e) => setPassengerCapacity(e.target.value)}
            placeholder="Passenger Cap."
            required
          />
          </div>)
 }
{(purpose === "Goods" || purpose === "PassengerWithgoods") &&( <div className="gm-field">
            <label className="gm-label">Goods Capacity (t)</label>
            <input
            className="form-control"
            type="number"
            value={goodsCapacity ?? ""}
            onChange={(e) => setGoodsCapacity(e.target.value)}
            placeholder="Goods Cap."
            required
          />
          </div> )}          
          

          <div className="gm-field">
            <label className="gm-label">Rate per Km</label>
            <input
            className="form-control"
            type="number"
            value={perKilometerRate}
            onChange={(e) => setPerKilometerRate(e.target.value)}
            placeholder="Rate / Km"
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
export default AddVehicle;
