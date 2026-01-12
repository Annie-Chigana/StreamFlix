import React from "react";

export default function MovieModal({ movie, isOpen, onClose }) {
    if (!isOpen || !movie) return null;

    return ( 
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-gray-900 text-white rounded-lg w-11/12 max-w-xl p-6 relative">
        <button
            onClick={onClose}
            className="absolute top-3 right-3 text-white font-bold text-xl">
                &times;
            </button>
            <img
               className="w-full h-64 object-cover rounded mb-4"
               src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
               alt={movie.title} 
            />
            <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
            <p className="text-gray-300 mb-2">
                <strong>Release Date: </strong> {movie.release_date}
            </p>
            <p>{movie.overview}</p>
        </div>
        </div>
    );
}