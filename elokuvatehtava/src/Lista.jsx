import React, { useState, createContext } from "react";
import Header from "./Header";
import ThemeToggle from "./ThemeToggle";
import Haku from "./Haku";
import Lomake from "./Lomake";
import Elokuvalista from "./Elokuvalista";
import "./Lista.css";

export const ThemeContext = createContext();
export const UserContext = createContext();

function Lista() {
  const [movies, setMovies] = useState([
    { title: "Inception", year: "2010", genre: "Sci-Fi" },
    { title: "Parasite", year: "2019", genre: "Drama" },
    { title: "The Matrix", year: "1999", genre: "Action" },
  ]);
  const [theme, setTheme] = useState("dark");
  const [user] = useState("Daniel");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const addMovie = (movie) => setMovies([...movies, movie]);
  const removeMovie = (index) =>
    setMovies(movies.filter((_, i) => i !== index));

  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div className={`app ${theme}`}>
          <Header />
          <ThemeToggle />
          <Haku searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <Lomake addMovie={addMovie} />
          <Elokuvalista movies={filteredMovies} removeMovie={removeMovie} />
        </div>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

export default Lista;