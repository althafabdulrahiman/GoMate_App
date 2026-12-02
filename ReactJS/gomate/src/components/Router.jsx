import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { LoginContext } from "../context/UserContext";
import DriverHome from "./driverApp/DriverHome";
import Home from "./Home";
import Drivers from "./drivers/Drivers";
import Header from "./Nav";
import Vehicles from "./vehicles/Vehicles";
import AddDriver from "./drivers/AddDriver";
import UpdateDriver from "./drivers/UpdateDriver";
import AddVehicle from "./vehicles/AddVehicle";
import UpdateVehicle from "./vehicles/UpdateVehicle";
import Orders from "./orders/Orders";
import AddOrder from "./orders/AddOrder";
import UpdateOrder from "./orders/UpdateOrder";
import Footer from "./Footer";
import Users from "./users/Users";
// import Dashboard from "./Dashboard";

// Admin-only pages send everyone else back to the dashboard.
const AdminOnly = ({ children }) => {
  const { isAdmin } = useContext(LoginContext);
  return isAdmin ? children : <Navigate to="/" replace />;
};

const Router = () => {
  const { isDriver } = useContext(LoginContext);

  return (
    <BrowserRouter>
      <div className="gm-app">
        <Header />
        <main className="gm-main">
        {isDriver ? (
          <Routes>
            <Route path="/" element={<DriverHome />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Navigate to="/" replace />} />

            <Route path="/drivers" element={<Drivers />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/addDriver" element={<AdminOnly><AddDriver /></AdminOnly>} />
            <Route path="/updateDriver" element={<AdminOnly><UpdateDriver /></AdminOnly>} />
            <Route path="/addVehicle" element={<AdminOnly><AddVehicle /></AdminOnly>} />
            <Route path="/updateVehicle" element={<AdminOnly><UpdateVehicle /></AdminOnly>} />
            <Route path="/users" element={<AdminOnly><Users /></AdminOnly>} />
            <Route path="/addOrder" element={<AddOrder />} />
            <Route path="/updateOrder" element={<UpdateOrder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
export default Router;
