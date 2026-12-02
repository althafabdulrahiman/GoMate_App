// import { useEffect, useState } from "react";
import { ClipboardCheck } from "react-bootstrap-icons";
import DetailModal from "../components/common/DetailModal";
import StatusBadge from "../components/common/StatusBadge";

// const OrderPopup = ({ orderId, setIsPopup, token }) => {
//   const [order, setOrder] = useState({});

//   useEffect(() => {
//     const fetchCurrentOrder = async () => {
//       const url = `${API_URL}/orders/get?id=${orderId}`;
//       const res = await fetch(url, {
//         method: "GET",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const dt = await res.json();
//       console.log("popup data:", dt.data);
//       setOrder(dt.data);
//     };

//     fetchCurrentOrder();
//   }, []);
//   return (
//     <div
//       style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100%",
//         height: "100%",
//         backgroundColor: "rgba(0,0,0,0.65)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         zIndex: 9999,
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "#fff",
//           padding: "20px",
//           borderRadius: "10px",
//           boxShadow: "0px 4px 8px rgba(0,0,0,0.3)",
//           width: "300px",
//           textAlign: "center",
//         }}
//       >
//         startLocation:{order.StartLocation}
//         endLocation:{order.DropLocation}
//         Distance:{order.Distance}
//         StartDate:{order.StartDate}
//         endDate:{order.EndDate}
//         Purpose:{order.Purpose}
//         ServiceType:{order.ServiceType}
//         {order.GoodsWeight > 0 ? (
//           <span>GoodsWeight:{order.GoodsWeight}</span>
//         ) : (
//           ""
//         )}
//         {order.PassengersCount > 0 ? (
//           <span>Passenger Count:{order.PassengersCount}</span>
//         ) : (
//           ""
//         )}
//         <button
//           style={{
//             backgroundColor: "#ff4d4f",
//             color: "white",
//             border: "none",
//             padding: "8px 12px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//           onClick={() => setIsPopup(false)}
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OrderPopup;

import { useEffect, useState } from "react";
import { API_URL } from "../config";

const OrderPopup = ({ orderId, setIsPopup, token }) => {
  const [order, setOrder] = useState({});

  useEffect(() => {
    const fetchCurrentOrder = async () => {
      const url = `${API_URL}/orders/get?id=${orderId}`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("popup order data:", dt.data);
      setOrder(dt.data);
    };

    fetchCurrentOrder();
  }, [orderId, token]);

  const formatDate = (value) =>
    value
      ? new Date(value).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "";

  return (
    <DetailModal
      title={
        order.StartLocation && order.DropLocation
          ? `${order.StartLocation} → ${order.DropLocation}`
          : "Order"
      }
      subtitle="Order details"
      icon={<ClipboardCheck size={16} />}
      badge={order.Status && <StatusBadge status={order.Status} />}
      onClose={() => setIsPopup(false)}
      items={[
        { label: "Start Location", value: order.StartLocation },
        { label: "Drop Location", value: order.DropLocation },
        { label: "Start Date", value: formatDate(order.StartDate) },
        { label: "End Date", value: formatDate(order.EndDate) },
        { label: "Service Type", value: order.ServiceType },
        {
          label: "Distance",
          value: order.Distance != null ? `${order.Distance} km` : "",
        },
        {
          label: "Passengers",
          value: order.PassengersCount,
          hidden: !(order.PassengersCount > 0),
        },
        {
          label: "Goods Weight",
          value: `${order.GoodsWeight} t`,
          hidden: !(order.GoodsWeight > 0),
        },
        { label: "Purpose", value: order.Purpose, full: true },
      ]}
    />
  );
};

export default OrderPopup;
