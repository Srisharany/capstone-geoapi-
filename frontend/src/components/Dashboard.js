import React, { useEffect, useState } from "react";

function Dashboard() {
  const [count, setCount] = useState(0);
  const apiKey = localStorage.getItem("api_key");

  useEffect(() => {
    fetch("http://localhost:5000/v1/usage", {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setCount(data.total);
      });
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total API Calls: {count}</p>
    </div>
  );
}

export default Dashboard;