import { useEffect, useState } from "react";
import { Truck } from "react-bootstrap-icons";
import DetailModal from "../components/common/DetailModal";
import StatusBadge from "../components/common/StatusBadge";
import { LoginContext } from "../context/UserContext";
import { useContext } from "react";
import { API_URL } from "../config";

const VehiclePopup = ({ vehicleId, setIsPopup }) => {
  const [vehicle, setVehicle] = useState({});

  const { token } = useContext(LoginContext);

  useEffect(() => {
    const fetchCurrentOrder = async () => {
      const url = `${API_URL}/vehicles/get?id=${vehicleId}`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("popup driver data:", dt.data);
      setVehicle(dt.data);
    };

    fetchCurrentOrder();
  }, [vehicleId, token]);

  return (
    <DetailModal
      title={vehicle.Name || "Vehicle"}
      subtitle={vehicle.RegistrationNumber || "Vehicle details"}
      icon={<Truck size={16} />}
      badge={vehicle.Status && <StatusBadge status={vehicle.Status} />}
      onClose={() => setIsPopup(false)}
      items={[
        { label: "Model", value: vehicle.Model },
        { label: "Type", value: vehicle.Type },
        { label: "Purpose", value: vehicle.Purpose },
        {
          label: "Rate per Km",
          value:
            vehicle.PerKilometerRate != null
              ? Number(vehicle.PerKilometerRate).toLocaleString()
              : "",
        },
        {
          label: "Passenger Capacity",
          value: vehicle.PassengerCapacity,
          hidden: !(vehicle.PassengerCapacity > 0),
        },
        {
          label: "Goods Capacity",
          value: `${vehicle.GoodsCapacity} t`,
          hidden: !(vehicle.GoodsCapacity > 0),
        },
      ]}
    />
  );
};

export default VehiclePopup;
