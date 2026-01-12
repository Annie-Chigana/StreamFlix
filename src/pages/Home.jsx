import React, { useEffect, useState } from "react";
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies } from "../services/tmdb"
import MovieRow from "../components/MovieRow";
import MovieModal from "../components/MovieModal";
import { searchMovies } from "../services/tmdb";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [loading, setLoading] = useState(false);


  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const popular = await getPopularMovies();
        const topRated = await getTopRatedMovies();
        const upcoming = await getUpcomingMovies();

        setPopularMovies(popular.results);
        setTopRatedMovies(topRated.results);
        setUpcomingMovies(upcoming.results);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();

  }, []);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  }

const handleSearch = async (query) => {
  try {
    setIsSearching(true);
    setLoading(true); // start loading
    const results = await searchMovies(query);
    setSearchResults(results.results);
  } catch (error) {
    console.error("Search failed:", error);
  } finally {
    setLoading(false); // stop loading
  }
};


  return (
    <div className="p-4 bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-6">StreamFlix</h1>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
        </div>
      ) : (
        <>
        {isSearching ? (
        <MovieRow
        title="Search Results"
        movies={searchResults}
        onMovieClick={handleMovieClick}
        />
      ) : (
        <>
        <MovieRow title="Popular Movies" movies={popularMovies} onMovieClick={handleMovieClick} />
        <MovieRow title="Top Rated Movies" movies={topRatedMovies} onMovieClick={handleMovieClick}/>
        <MovieRow title="Upcoming Movies" movies={upcomingMovies} onMovieClick={handleMovieClick}/>
        </>
      )}
        </>
      )}
      
        
        <MovieModal movie={selectedMovie} isOpen={isModalOpen} onClose={handleCloseModal} />

    </div>
  )
}
