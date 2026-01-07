import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section
        id="movie-list-section"
        className="flex flex-col gap-[80px] items-center py-10"
      >
        {/* Render Movie Lists Here */}
        <h1 className="text-[40px]">Movie List Section</h1>

        {movies.map((movie) => {
          return (
            <div className="flex flex-row justify-between gap-[30px] w-[400px] rounded-[10px] bg-white shadow-2xl p-[16px]">
              <div className="w-[102px] h-[100px] overflow-hidden rounded-[10px]">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-[10px] justify-between text-[20px] w-[231px]">
                <div key={movie.title}>
                  <span>Title: {movie.title}</span>
                </div>

                <div key={movie.year}>
                  <span>Year: {movie.year}</span>
                </div>

                <div key={movie.runtime}>
                  <span>Runtime: {movie.runtime}</span>
                </div>

                <div key={movie.genres} className="flex flex-wrap">
                  Genres:
                  {movie.genres.map((genres) => {
                    return (
                      <div className="flex justify-center items-center h-[27px] bg-[#EAAC99] rounded-[10px] text-[16px] p-[5px] mx-[2px] font-">
                        {genres}
                      </div>
                    );
                  })}
                </div>

                <div key={movie.imdbRating}>
                  <span>IMDB Ratings: {movie.imdbRating}</span>
                </div>

                <div key={movie.imdbVotes}>
                  <span>IMDB Votes: {movie.imdbVotes}</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default App;
