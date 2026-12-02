import { useContext, useState } from "react";
import { LoginContext } from "../context/UserContext";
import Login from "./Login";
import Router from "./Router";
import ResetPassword from "./auth/ResetPassword";

const Loging = () => {
  const { loadData } = useContext(LoginContext);
  const [isResetPage, setIsResetPage] = useState(
    window.location.pathname === "/reset-password"
  );

  // Password-reset link from the email works whether or not someone is signed in
  if (isResetPage) {
    return (
      <ResetPassword
        onDone={() => {
          window.history.replaceState(null, "", "/");
          setIsResetPage(false);
        }}
      />
    );
  }

  return <div>{loadData ? <Router /> : <Login />}</div>;
};

export default Loging;
