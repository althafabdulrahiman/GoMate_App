import { useEffect, useState } from "react";
import { PersonBadge } from "react-bootstrap-icons";
import DetailModal from "../components/common/DetailModal";
import StatusBadge from "../components/common/StatusBadge";
import { LoginContext } from "../context/UserContext";
import { useContext } from "react";
import { API_URL } from "../config";

const DriverPopup = ({ driverId, setIsPopup }) => {
  const [driver, setDriver] = useState({});

  const { token } = useContext(LoginContext);

  useEffect(() => {
    const fetchCurrentOrder = async () => {
      const url = `${API_URL}/drivers/get?id=${driverId}`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("popup driver data:", dt.data);
      setDriver(dt.data);
    };

    fetchCurrentOrder();
  }, [driverId, token]);

  return (
    <DetailModal
      title={driver.Name || "Driver"}
      subtitle="Driver details"
      icon={<PersonBadge size={16} />}
      badge={driver.Status && <StatusBadge status={driver.Status} />}
      onClose={() => setIsPopup(false)}
      items={[
        { label: "Mobile", value: driver.Mobile },
        { label: "License", value: driver.License },
        {
          label: "Per Day Rate",
          value:
            driver.PerDayRate != null
              ? `${Number(driver.PerDayRate).toLocaleString()} / day`
              : "",
        },
        {
          label: "Overtime Rate",
          value:
            driver.OvertimeRate != null
              ? `${Number(driver.OvertimeRate).toLocaleString()} / hr`
              : "",
        },
      ]}
    />
  );
};

export default DriverPopup;
