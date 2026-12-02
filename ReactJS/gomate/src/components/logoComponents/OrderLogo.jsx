import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../context/UserContext";
import OrderLogoData from "./OrderLogoData";

const OrderLogo = ({
  sortedOrders,
  setOrders,
  drivers,
  setDrivers,
  vehicles,
  setVehicles,
}) => {
  
  return (
    <div className="gm-orders-grid">
      {sortedOrders.map(
        (order) =>
          order.Status === "Active" && (
            <OrderLogoData
              key={order._id}
              order={order}
              setOrders={setOrders}
              drivers={drivers}
              setDrivers={setDrivers}
              vehicles={vehicles}
              setVehicles={setVehicles}
            />
          )
      )}
    </div>
  );
};
export default OrderLogo;
