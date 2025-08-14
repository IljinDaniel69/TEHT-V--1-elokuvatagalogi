import React, { useState } from "react";

function Lomake({ addMovie }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !year || !genre) return;
    addMovie({ title, year, genre });
    setTitle("");
    setYear("");
    setGenre("");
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
        onChange={(e) => setYear(e.target.value)}
      />
      <input
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <button type="submit">Lisää elokuva</button>
    </form>
  );
}

export default Lomake;