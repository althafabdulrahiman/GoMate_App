import { Truck } from "react-bootstrap-icons";
import VehicleLogoData from "./VehicleLogoData";

const VehicleLogo = ({ vehicles }) => {
  const activeVehicles = vehicles.filter(
    (vehicle) => vehicle.Status === "Active"
  );

  if (activeVehicles.length === 0) {
    return (
      <div className="gm-empty">
        <Truck size={26} />
        No available vehicles
      </div>
    );
  }

  return (
    <div className="gm-resource-list">
      {activeVehicles.map((vehicle) => (
        <VehicleLogoData key={vehicle._id} vehicle={vehicle} />
      ))}
    </div>
  );
};
export default VehicleLogo;
