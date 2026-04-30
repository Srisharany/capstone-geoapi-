import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Dropdowns from "./components/Dropdowns";
import Search from "./components/Search";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("api_key")
  );

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🌍 Geo API App</h1>

      <button
        onClick={() => {
          localStorage.clear();
          setIsLoggedIn(false);
        }}
      >
        Logout
      </button>

      <Dashboard />
      <Dropdowns />
      <Search />
    </div>
  );
}

export default App;