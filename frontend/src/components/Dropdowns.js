import React, { useEffect, useState } from "react";

const API = "http://localhost:5000/v1";

function Dropdowns() {
  const apiKey = localStorage.getItem("api_key");

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [subs, setSubs] = useState([]);
  const [villages, setVillages] = useState([]);

  // LOAD STATES
  useEffect(() => {
    fetch(`${API}/states`, {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => {
        console.log("States API:", data); // DEBUG
        setStates(data.data || []); // 🔥 SAFE FIX
      })
      .catch(err => console.error(err));
  }, []);

  // LOAD DISTRICTS
  const loadDistricts = (id) => {
    fetch(`${API}/districts/state/${id}`, {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => setDistricts(data.data || [])); // 🔥 SAFE
  };

  // LOAD SUBDISTRICTS
  const loadSubs = (id) => {
    fetch(`${API}/subdistricts/district/${id}`, {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => setSubs(data.data || [])); // 🔥 SAFE
  };

  // LOAD VILLAGES
  const loadVillages = (id) => {
    fetch(`${API}/villages/subdistrict/${id}`, {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => setVillages(data.data || [])); // 🔥 SAFE
  };

  return (
    <div>
      <h3>Select Location</h3>

      {/* STATE */}
      <select onChange={e => loadDistricts(e.target.value)}>
        <option>Select State</option>
        {(states || []).map(s => (
          <option key={s.state_id} value={s.state_id}>
            {s.state_name}
          </option>
        ))}
      </select>

      {/* DISTRICT */}
      <select onChange={e => loadSubs(e.target.value)}>
        <option>Select District</option>
        {(districts || []).map(d => (
          <option key={d.district_id} value={d.district_id}>
            {d.district_name}
          </option>
        ))}
      </select>

      {/* SUBDISTRICT */}
      <select onChange={e => loadVillages(e.target.value)}>
        <option>Select Subdistrict</option>
        {(subs || []).map(s => (
          <option key={s.subdistrict_id} value={s.subdistrict_id}>
            {s.subdistrict_name}
          </option>
        ))}
      </select>

      {/* VILLAGE */}
      <select>
        <option>Select Village</option>
        {(villages || []).map(v => (
          <option key={v.village_id}>
            {v.village_name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdowns;