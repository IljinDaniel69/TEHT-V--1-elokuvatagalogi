import React, { useState } from "react";

function Lomake({ addMovie }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !year || !genre) return;
    if (isNaN(year)) {
      setError("Anteeksi, mutta vain käy numerot!");
      return;
    }
    addMovie({ title, year, genre });
    setTitle("");
    setYear("");
    setGenre("");
    setError("");
  };

  const handleYearChange = (e) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) {
      setError("Anteeksi, mutta vain käy numerot!");
    } else {
      setError("");
      setYear(value);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nimi"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Vuosi"
        value={year}
        onChange={handleYearChange}
      />
      <input
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <button type="submit">Lisää elokuva</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default Lomake;