import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { LoginContext } from "../context/UserContext";

const Header = () => {
  const { logout, isDriver, isAdmin, username, role } = useContext(LoginContext);

  const roleLabel =
    role === "admin" ? "Admin" : role === "driver" ? "Driver" : "Staff";


  const handleLogout = (e) => {
  e.preventDefault();

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  const todayStr = `${yyyy}-${mm}-${dd}`; // "YYYY-MM-DD" format

  localStorage.setItem(
    "dateRange",
    JSON.stringify({
      startDate: todayStr,
      endDate: todayStr,
    })
  );

  logout();
};


  return (
    // <div
    //   className="d-flex flex-column p-3  text-white vh-100"
    //   style={{ width: "250px", backgroundColor: "gray" }}
    // >
    //   <ul className="nav nav-pills flex-column mb-auto">
    //     <li className="nav-item">
    //       <Link to="/" className="nav-link text-white">
    //         Home
    //       </Link>
    //     </li>
    //     <li>
    //       <Link to="/drivers" className="nav-link text-white">
    //         Drivers
    //       </Link>
    //     </li>
    //     <li>
    //       <Link to="/vehicles" className="nav-link text-white">
    //         Vehicles
    //       </Link>
    //     </li>
    //     <li>
    //       <Link to="/orders" className="nav-link text-white">
    //         Orders
    //       </Link>
    //     </li>
    //   </ul>
    // </div>

    // ---------------------------------------------------------------------------------------
    <nav
      className="navbar navbar-expand-lg sticky-top gm-navbar"
      data-bs-theme="dark"
    >
      <div className="container-fluid px-3 px-lg-4">
        <Link
          className="navbar-brand gm-brand"
          to="/"
        >
          <h1>GoMate</h1>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {isDriver ? (
              <li className="nav-item">
                <NavLink className="nav-link gm-nav-link" to="/" end>
                  My Trips
                </NavLink>
              </li>
            ) : (
              <>
            <li className="nav-item">
              <NavLink
                className="nav-link gm-nav-link"
                to="/"
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link gm-nav-link"
                to="/drivers"
              >
                Drivers
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link gm-nav-link"
                to="/vehicles"
              >
                Vehicles
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link gm-nav-link"
                to="/orders"
              >
                Orders
              </NavLink>
            </li>
            {isAdmin && (
              <li className="nav-item">
                <NavLink className="nav-link gm-nav-link" to="/users">
                  Users
                </NavLink>
              </li>
            )}
              </>
            )}
            <li className="nav-item gm-user-chip">
              <span className="gm-user-name">{username}</span>
              <span className={`gm-role-pill role-${role}`}>{roleLabel}</span>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/login"
                onClick={handleLogout}
              >
               <button className="gm-btn-outline">Logout</button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    //--------------------------------------------------
  );
};
export default Header;
