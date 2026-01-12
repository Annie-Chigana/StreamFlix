import React from "react";

export default function MovieCard({ movie, onClick }) {
  const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

  return (
    <div
      className="w-40 sm:w-48 md:w-52 hover:scale-105 transition-transform duration-200 cursor-pointer"
      onClick={onClick}
    >
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE}${movie.poster_path}`
            : "placeholder.png"
        }
        alt={movie.title}
        className="max-w-40 object-cover rounded-md hover:scale-105 tansition-transform"
      />

      <h2 className="text-white text-sm mt-2 line-clamp-2">
        {movie.title}
      </h2>
    </div>
  );
}
