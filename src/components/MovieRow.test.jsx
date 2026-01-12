import { render, screen } from "@testing-library/react";
import MovieRow from "./MovieRow";
import { BrowserRouter } from "react-router-dom";

const mockMovies = [
  { id: 1, title: "Movie One", poster_path: "/one.jpg" },
  { id: 2, title: "Movie Two", poster_path: "/two.jpg" },
];

test("renders MovieRow title", () => {
  render(
    <BrowserRouter>
      <MovieRow title="Popular Movies" movies={mockMovies} />
    </BrowserRouter>
  );

  expect(screen.getByText("Popular Movies")).toBeInTheDocument();
});

test("renders correct number of movies", () => {
  render(
    <BrowserRouter>
      <MovieRow title="Popular Movies" movies={mockMovies} />
    </BrowserRouter>
  );

  const images = screen.getAllByRole("img");
  expect(images.length).toBe(mockMovies.length);
});
