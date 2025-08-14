import React from "react";

function Elokuvalista({ movies, removeMovie }) {
  return (
    <div>
      {movies.map((movie, index) => (
        <div key={index}>
          {movie.title} ({movie.year}) - {movie.genre}{" "}
          <button onClick={() => removeMovie(index)}>Poista</button>
        </div>
      ))}
    </div>
  );
}

export default Elokuvalista;