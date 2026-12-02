import { PersonBadge } from "react-bootstrap-icons";
import DriversLogoData from "./DriversLogoData";

const DriverLogo = ({ drivers, setDrivers }) => {
  const activeDrivers = drivers.filter((driver) => driver.Status === "Active");

  if (activeDrivers.length === 0) {
    return (
      <div className="gm-empty">
        <PersonBadge size={26} />
        No available drivers
      </div>
    );
  }

  return (
    <div className="gm-resource-list">
      {activeDrivers.map((driver) => (
        <DriversLogoData
          key={driver._id}
          driver={driver}
          setDrivers={setDrivers}
        />
      ))}
    </div>
  );
};
export default DriverLogo;
