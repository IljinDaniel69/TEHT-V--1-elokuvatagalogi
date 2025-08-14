import React from "react";

function Haku({ searchTerm, setSearchTerm }) {
  return (
    <input
      placeholder="Hae elokuvaa..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default Haku;