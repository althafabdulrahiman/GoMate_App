// const DriverLogoData = ({ driver }) => {
//   const handleDragStart = (e) => {
//     e.dataTransfer.setData("type", "driver");
//     e.dataTransfer.setData("driverId", driver._id);
//   };

import { useState } from "react";
import { GripVertical } from "react-bootstrap-icons";
import DriverPopup from "../../Popup/DriverPopup";

//   return (
//     <div
//       draggable
//       onDragStart={handleDragStart}
//       style={{
//         backgroundColor: "#90EE90",
//         padding: "0",
//         margin: "0",
//         border: "1px solid #000",
//         borderRadius: "5px",
//       }}
//     >
//       <h4 style={{ fontSize: "10px" }}>{driver.Name}</h4>
//     </div>
//   );
// };

// export default DriverLogoData;

const DriverLogoData = ({ driver, setDrivers }) => {
  const [isPopup, setIsPopup] = useState(false);
  const driverId = driver._id;
  const handleDragStart = (e) => {
    e.dataTransfer.setData("driverId", driver._id);
  };

  const handleSubmit = () => {
    setIsPopup(true);
  };

  const initials = (driver.Name || "?")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div
        draggable
        onDragStart={handleDragStart}
        className="gm-resource"
        title={`${driver.Name} · ${driver.License || "—"} · ${
          driver.PerDayRate ?? 0
        }/day\nDrag onto an order to assign`}
      >
        <div className="gm-avatar">{initials}</div>
        <div className="gm-resource-body" onClick={handleSubmit}>
          <span className="gm-resource-name">{driver.Name}</span>
          {driver.License && (
            <span className="gm-resource-meta">{driver.License}</span>
          )}
        </div>
        <GripVertical className="gm-grip" size={13} />
      </div>
      {isPopup && <DriverPopup driverId={driverId} setIsPopup={setIsPopup} />}
    </>
  );
};

export default DriverLogoData;
