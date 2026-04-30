import React, { useState } from "react";

const API = "http://localhost:5000/v1";

function Search() {
  const apiKey = localStorage.getItem("api_key");
  const [results, setResults] = useState([]);

  const handleSearch = (q) => {
    fetch(`${API}/search?q=${q}`, {
      headers: { "X-API-Key": apiKey }
    })
      .then(res => res.json())
      .then(data => setResults(data.data || []));
  };

  return (
    <div>
      <input placeholder="Search village..." onChange={e => handleSearch(e.target.value)} />

      <ul>
        {results.map((r, i) => (
          <li key={i}>{r.label}</li>
        ))}
      </ul>
    </div>
  );
}

export default Search;