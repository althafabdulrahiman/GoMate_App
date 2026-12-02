import { useState, useEffect } from "react";
import { API_URL } from "../config";

const UseOrderHook = (token, orderId) => {
  const url = `${API_URL}/orders/get?id=${orderId}`;

  const [checkOrder, setCheckOrder] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });
        const { data } = await res.json();
        setCheckOrder(data);
      } catch (error) {
        console.log("error:", error.message);
      }
    };
    fetchData();
  }, []);

  return [checkOrder, setCheckOrder];
};
export default UseOrderHook;
