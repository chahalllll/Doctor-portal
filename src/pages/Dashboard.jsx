import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/dashboard")
      .then((res) => setMetrics(res.data))
      .catch((err) => console.error("Error fetching dashboard:", err));
  }, []);

  return (
    <div>
      <h2>Dashboard Metrics</h2>
      {metrics.map((metric) => (
        <div key={metric._id}>
          <strong>{metric.metric}:</strong> {metric.value}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
