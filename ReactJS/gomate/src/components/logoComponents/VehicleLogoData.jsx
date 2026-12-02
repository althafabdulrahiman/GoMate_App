// const VehicleLogoData = ({ vehicle }) => {
//   const handleDragStart = (e) => {
//     e.dataTransfer.setData("type", "vehicle");
//     e.dataTransfer.setData("vehicleId", vehicle._id);
//   };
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
//       <h4 style={{ fontSize: "10px" }}>🚗{vehicle.Name}</h4>
//     </div>
//   );
// };

import { useState } from "react";
import { CarFrontFill, GripVertical } from "react-bootstrap-icons";
import VehiclePopup from "../../Popup/VehiclePopup";

// export default VehicleLogoData;

const VehicleLogoData = ({ vehicle }) => {
  const vehicleId = vehicle._id;

  const [isPopup, setIsPopup] = useState(false);
  const handleDragStart = (e) => {
    e.dataTransfer.setData("vehicleId", vehicle._id);
  };

  return (
    <>
      <div
        draggable
        onDragStart={handleDragStart}
        className="gm-resource"
        title={`${vehicle.Name} · ${vehicle.RegistrationNumber || "—"} · ${
          vehicle.PassengerCapacity ?? 0
        } seats\nDrag onto an order to assign`}
      >
        <div className="gm-avatar gm-avatar-outline">
          <CarFrontFill size={12} />
        </div>
        <div className="gm-resource-body" onClick={() => setIsPopup(true)}>
          <span className="gm-resource-name">{vehicle.Name}</span>
          {vehicle.Type && (
            <span className="gm-resource-meta">{vehicle.Type}</span>
          )}
        </div>
        <GripVertical className="gm-grip" size={13} />
      </div>
      {isPopup && (
        <VehiclePopup vehicleId={vehicleId} setIsPopup={setIsPopup} />
      )}
    </>
  );
};

export default VehicleLogoData;
