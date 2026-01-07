import "./App.css";
import movies from "./data/movies";
import MovieCard from "./components/MovieCard";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h2 className="section-title">Movie List Section</h2>

        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
