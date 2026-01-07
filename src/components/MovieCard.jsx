function MovieCard({ movie }) {
    return (
      <div className="movie-card">
        <img
          src={movie.image}
          alt={movie.title}
          className="movie-image"
        />
  
        <div className="movie-info">
          <p>
            <strong>Title:</strong> {movie.title}
          </p>
          <p>
            <strong>Year:</strong> {movie.year}
          </p>
          <p>
            <strong>Runtime:</strong> {movie.runtime}
          </p>
  
          <div className="genres">
            <strong>Genres:</strong>
            {movie.genres.map((genre, index) => (
              <span className="genre-tag" key={index}>
                {genre}
              </span>
            ))}
          </div>
  
          <p>
            <strong>IMDB Ratings:</strong> {movie.imdbRating}
          </p>
          <p>
            <strong>IMDB Votes:</strong> {movie.imdbVotes}
          </p>
        </div>
      </div>
    );
  }
  
  export default MovieCard;
  