const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

console.log(import.meta.env.VITE_TMDB_API_KEY);


async function fetchFromTMDB(endpoint) {
    try {
        const separator = endpoint.includes("?") ? "&" : "?";
        const res = await fetch(
            `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        return await res.json();
    } catch (err) {
        console.error("TMDB API Error:", err);
        throw err;
    }
}

export function getPopularMovies() {
    return fetchFromTMDB("/movie/popular");
}

export function getTopRatedMovies() {
    return fetchFromTMDB("/movie/top_rated");
}

export function getUpcomingMovies() {
    return fetchFromTMDB("/movie/upcoming");
}

export function searchMovies(query) {
    return fetchFromTMDB(`/search/movie?query=${encodeURIComponent(query)}`);
}

export default {
    getPopularMovies,
    getTopRatedMovies,
    getUpcomingMovies,
    searchMovies,
};
