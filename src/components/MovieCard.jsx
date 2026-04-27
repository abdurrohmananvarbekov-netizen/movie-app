import React from 'react';

const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const MovieCard = ({ movie }) => {
  const poster = movie.poster_path ? IMG_URL + movie.poster_path : 'https://via.placeholder.com/500x750';

  return (
    <div className="movie">
      <img src={poster} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <span className="orange">{movie.vote_average}</span>
      </div>
      <span className="date">{movie.release_date}</span>
    </div>
  );
};

export default MovieCard;