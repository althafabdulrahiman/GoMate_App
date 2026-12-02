// import DriverLogo from "./logoComponents/DriverLogo";
// import OrderLogo from "./logoComponents/OrderLogo";
// import VehicleLogo from "./logoComponents/VehicleLogo";
// import { useState, useEffect, useContext } from "react";
// import { LoginContext } from "../context/UserContext";

// const Home = () => {
//   const [drivers, setDrivers] = useState([]);
//   const [vehicles, setVehicles] = useState([]);
//   const [orders, setOrders] = useState([]);

//   const { token } = useContext(LoginContext);

//   useEffect(() => {
//     const fetchDriverData = async () => {
//       const url = `http://localhost:3001/drivers/getAvailable`;
//       const res = await fetch(url, {
//         method: "GET",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const dt = await res.json();
//       console.log("home driverdata:", dt.data);
//       setDrivers(dt.data);
//     };

//     const fetchOrderData = async () => {
//       const url = `http://localhost:3001/orders/get`;
//       const res = await fetch(url, {
//         method: "GET",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const dt = await res.json();
//       console.log("home orderdata:", dt.data);
//       setOrders(dt.data);
//     };

//     const fetchVehicleData = async () => {
//       const url = `http://localhost:3001/vehicles/getAvailable`;
//       const res = await fetch(url, {
//         method: "GET",
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const dt = await res.json();
//       console.log("home vehicledata:", dt.data);
//       setVehicles(dt.data);
//     };
//     fetchDriverData();
//     fetchOrderData();
//     fetchVehicleData();
//   }, [token]);

//   return (
//     <div>
//       <div
//         style={{
//           height: "7px",
//           textAlign: "center",
//           color: "gray",
//           backgroundColor: "#FFD700",
//           boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
//           position: "fixed",
//         }}
//       ></div>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-around",
//           alignItems: "center",
//           height: "250px",
//           margin: "30px",
//         }}
//       >
//         <div
//           style={{
//             backgroundColor: "#FFD700",
//             padding: "10px",
//             width: "250px",
//             borderRadius: "10px",
//             boxSizing: "border-box",
//             height: "200px", // fixed height
//             overflowY: "auto", // enables scroll when overflow
//             boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
//             display: "flex",
//             flexDirection: "column",
//             gap: "5px",
//             border: "4px solid gray",
//           }}
//         >
//           <h6 className="gm-card-title">Drivers</h6>
//           <div style={{ flex: 1 }}>
//             <DriverLogo drivers={drivers} setDrivers={setDrivers} />
//           </div>
//         </div>

//         <div
//           style={{
//             backgroundColor: "#FFD700",
//             padding: "10px",
//             width: "250px",
//             borderRadius: "10px",
//             boxSizing: "border-box",
//             height: "200px", // fixed height
//             overflowY: "auto",
//             boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
//             display: "flex",
//             flexDirection: "column",
//             gap: "5px",
//             border: "4px solid gray",
//           }}
//         >
//           <h6 className="gm-card-title">Vehicles</h6>
//           <div style={{ flex: 1 }}>
//             <VehicleLogo vehicles={vehicles} setVehicles={setVehicles} />
//           </div>
//         </div>
//       </div>
//       <div>
//         <h6 style={{ textAlign: "center" }}>Orders</h6>
//         <OrderLogo
//           orders={orders}
//           setOrders={setOrders}
//           drivers={drivers}
//           setDrivers={setDrivers}
//           vehicles={vehicles}
//           setVehicles={setVehicles}
//         />
//       </div>
//     </div>
//   );
// };
// export default Home;

import DriverLogo from "./logoComponents/DriverLogo";
import OrderLogo from "./logoComponents/OrderLogo";
import VehicleLogo from "./logoComponents/VehicleLogo";
import { useState, useEffect, useContext,useRef } from "react";
import { LoginContext } from "../context/UserContext";


import {
  PersonBadge,
  Truck,
  ClipboardCheck,
  Inbox,
} from "react-bootstrap-icons";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // main css
import "react-date-range/dist/theme/default.css";

const Home = () => {
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [orders, setOrders] = useState([]);
  const [allOrders,setAllOrders]=useState([])

const [dateRange, setDateRange] = useState(() => {
  const saved = localStorage.getItem("dateRange");
  if (saved) {
    const parsed = JSON.parse(saved);
    return [
      {
        startDate: new Date(parsed.startDate),
        endDate: new Date(parsed.endDate),
        key: "selection",
      },
    ];
  }
  return [
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ];
});

useEffect(() => {
  localStorage.setItem(
    "dateRange",
    JSON.stringify({
      startDate: dateRange[0].startDate,
      endDate: dateRange[0].endDate,
    })
  );
}, [dateRange]);

  
  const [showPicker, setShowPicker] = useState(false);

  const pickerRef=useRef(null)

  const { token } = useContext(LoginContext);

  useEffect(() => {
    const fetchDriverData = async () => {
      const url = `http://localhost:3001/drivers/getAvailable`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      setDrivers(dt.data);
    };

    const fetchOrderData = async () => {
const startDate = dateRange[0].startDate.toISOString();
const endDate = dateRange[0].endDate.toISOString();

      const url = `http://localhost:3001/orders/get?StartDate=${startDate}&EndDate=${endDate}`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      console.log("althaf orders:",dt.data)
      setOrders(dt.data);
    };

    const fetchAllOrders = async () => {
      const url = `http://localhost:3001/orders/get`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      setAllOrders(dt.data);
    };
  


    const fetchVehicleData = async () => {
      const url = `http://localhost:3001/vehicles/getAvailable`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const dt = await res.json();
      setVehicles(dt.data);
    };

    fetchDriverData();
    fetchOrderData();
    fetchVehicleData();
    fetchAllOrders();
  }, [token,dateRange]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeDriverCount = drivers.filter((d) => d.Status === "Active").length;
  const activeVehicleCount = vehicles.filter((v) => v.Status === "Active").length;
  const activeOrders = orders.filter((o) => o.Status === "Active");
  const activeOrderCount = activeOrders.length;

  const sortedOrders=[...orders].sort((a,b)=>
  {const aHasAssigned=a.Driver && a.Vehicle;
    const bHasAssigned=b.Driver && b.Vehicle;
    if(!aHasAssigned && bHasAssigned) return -1;
    if(aHasAssigned && !bHasAssigned) return 1;
    return 0;
  })

  return (
    <div>
      {/* Top gold accent bar */}
      <div
        style={{
          height: "3px",
          background: "var(--gm-gold-gradient)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
          zIndex: 1100,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
        }}
      ></div>
      <div className="gm-home-toolbar">
        <button
          className="gm-date-btn"
          onClick={() => setShowPicker(!showPicker)}
        >
          {`From: ${dateRange[0].startDate.toLocaleDateString("en-GB")}  To: ${dateRange[0].endDate.toLocaleDateString("en-GB")}`}
        </button>

        {showPicker && (
          <div ref={pickerRef} className="gm-date-popover">
            <DateRange
              editableDateInputs={true}
              onChange={(item) => setDateRange([item.selection])}
              moveRangeOnFirstSelection={false}
              ranges={dateRange}
              rangeColors={["#d9b65d"]}
            />
          </div>
        )}
      </div>

      <div className="gm-home-layout">
        {/* Left side: Drivers + Vehicles stacked */}
        <div className="gm-home-side">
          {/* Drivers card */}
          <div className="gm-panel gm-panel-scroll">
            <div className="gm-panel-header">
              <div className="gm-panel-icon">
                <PersonBadge size={16} />
              </div>
              <div className="gm-panel-heading">
                <h6>Drivers</h6>
                <small>Drag onto an order to assign</small>
              </div>
              <span className="gm-count">{activeDriverCount}</span>
            </div>
            <DriverLogo drivers={drivers} setDrivers={setDrivers} />
          </div>

          {/* Vehicles card */}
          <div className="gm-panel gm-panel-scroll">
            <div className="gm-panel-header">
              <div className="gm-panel-icon">
                <Truck size={16} />
              </div>
              <div className="gm-panel-heading">
                <h6>Vehicles</h6>
                <small>Drag onto an order to assign</small>
              </div>
              <span className="gm-count">{activeVehicleCount}</span>
            </div>
            <VehicleLogo vehicles={vehicles} setVehicles={setVehicles} />
          </div>
        </div>

        {/* Right side: Orders */}
        <div className="gm-panel gm-orders-panel">
          <div className="gm-panel-header">
            <div className="gm-panel-icon">
              <ClipboardCheck size={16} />
            </div>
            <div className="gm-panel-heading">
              <h6>Orders</h6>
              <small>
                {activeOrderCount === 0
                  ? "Nothing scheduled in this date range"
                  : `${activeOrderCount} active ${activeOrderCount === 1 ? "order" : "orders"} in this date range`}
              </small>
            </div>
            <div className="gm-legend">
              <span>
                <span className="gm-dot" style={{ background: "var(--gm-danger)" }} />
                Pending
              </span>
              <span>
                <span className="gm-dot" style={{ background: "var(--gm-success)" }} />
                Assigned
              </span>
            </div>
            <span className="gm-count">{activeOrderCount}</span>
          </div>

          {activeOrderCount === 0 ? (
            <div className="gm-empty" style={{ minHeight: "320px" }}>
              <Inbox size={36} />
              <div>No orders for the selected date range</div>
              <small>Pick another range with the date button above.</small>
            </div>
          ) : (
          <OrderLogo
            sortedOrders={sortedOrders}
            setOrders={setOrders}
            drivers={drivers}
            setDrivers={setDrivers}
            vehicles={vehicles}
            setVehicles={setVehicles}
          />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
