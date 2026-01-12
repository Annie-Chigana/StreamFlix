import { render, screen, waitFor } from "@testing-library/react";
import Home from "./Home";
import { BrowserRouter } from "react-router-dom";
import * as tmdb from "../services/tmdb";

// Mock API functions
jest.mock("../services/tmdb");

const mockMovies = {
  results: [
    { id: 1, title: "Mock Movie", poster_path: "/mock.jpg" },
  ],
};

test("renders movies on Home page", async () => {
  tmdb.getPopularMovies.mockResolvedValue(mockMovies);
  tmdb.getTopRatedMovies.mockResolvedValue(mockMovies);
  tmdb.getUpcomingMovies.mockResolvedValue(mockMovies);

  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );

  await waitFor(() => {
    expect(screen.getByText("Mock Movie")).toBeInTheDocument();
  });
});
