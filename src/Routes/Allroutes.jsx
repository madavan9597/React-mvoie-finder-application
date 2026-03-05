import { Routes, Route } from "react-router-dom";
import { MovieDeatails, MovieList, PagenotFound, Search } from "../pages"

export const AllRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MovieList api="movie/now_playing"title="movie list" />} />

            <Route path="movie/popular" element={<MovieList api="movie/popular"title="popular movies" />} />

            <Route path="movie/top" element={<MovieList api="movie/top_rated" title="top rated movies" />} />

            <Route path="movie/upcoming" element={<MovieList api="movie/upcoming" title="upcoming movies"/>} />

            <Route path="search" element={<Search api="search/movie" />} />

            <Route path="movie/:id" element={<MovieDeatails />} />
            
            <Route path="*" element={<PagenotFound title="page not found" />} />

        </Routes>
    )
}



     





