import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function MovieRow({ title, movies, onMovieClick }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const amount = direction === "left" ? -300 : 300;
    rowRef.current.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="my-4">
      <h2 className="text-white text-xl font-bold mb-3">{title}</h2>

      {/* Wrapper for arrows + row */}
      <div className="relative group">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 z-10 hidden group-hover:flex items-center bg-black/60 px-2"
        >
          <ChevronLeft className="text-white" size={32} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 z-10 hidden group-hover:flex items-center bg-black/60 px-2"
        >
          <ChevronRight className="text-white" size={32} />
        </button>

        {/* Movie Row */}
        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto overflow-y-hidden flex-nowrap pb-4 scrollbar-hide px-8"
        >
          {movies.map((movie) => (
            <div key={movie.id} className="flex-shrink-0">
              <MovieCard
                movie={movie}
                onClick={() => onMovieClick(movie)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
