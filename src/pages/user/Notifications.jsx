import { useEffect, useState } from "react";
import axios from "axios";

const Notifications = () => {
  const [data, setData] = useState([]);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: { Authorization: token },
      });

      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Notifications</h1>

      {data.map((n) => (
        <div key={n._id} className="border p-3 mt-3 rounded">
          <p>{n.message}</p>
          <small>{new Date(n.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
};

export default Notifications;