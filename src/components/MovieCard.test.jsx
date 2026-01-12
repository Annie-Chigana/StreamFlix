import { render, screen } from "@testing-library/react";
import MovieCard from "./MovieCard";
import { BrowserRouter } from "react-router-dom";

const mockMovie = {
    id:1,
    title: "Inception",
    poster_path:"/test.jpg",
}

test("renders movie title", () => {
    render(
        <BrowserRouter>
            <MovieCard moive={mockMovie} />
        </BrowserRouter>
    );

    expect(screen.getByText("Inception")).toBeInTheDocument();
});

test("renders movies poster image", () => {
    render(
        <BrowserRouter>
        <MovieCard movie={mockMovie} />
        </BrowserRouter>
    );

    const img = screen.getByRole("img");
    expect(img).toHaveAttribute(
        "src",
        expect.stringContaing("/test.jpg")
    );
});