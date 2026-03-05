import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const MovieDeatails = () => {

  const { id } = useParams();
  const [data, setData] = useState({});

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2OWViNjYxZDllMTZiYzAwZjA2MjYyZjRiY2I4Mjg5MyIsIm5iZiI6MTc3MjI4NjUwMC41MDcsInN1YiI6IjY5YTJmMjI0ZTFiNjE2NDhmYWE3OTZmOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.zfkXVH3rDGHxCM-zy93Vi-0qQed1HFIFJ8KyuWWjx1A"
    }
  };

  useEffect(()=>{
    document.title = `${data.original_title}/cinebite`;
  })

  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}`,
        options
      );
      const result = await response.json();
      setData(result);
    }

    fetchMovies();
  }, [id]);

  return (
    <main className="pt-24">
      <section className="flex justify-around flex-wrap py-5 items-center">

        {/* Poster */}
        <div className="max-w-sm pr-5">
          {data.poster_path && (
            <img
              className="rounded"
              src={`https://image.tmdb.org/t/p/w500/${data.poster_path}`}
              alt={data.original_title}
            />
          )}
        </div>

        {/* Movie Info */}
        <div className="max-w-2xl text-gray-700 text-lg">

          <h1 className="text-4xl font-bold my-3 text-center lg:text-left">
            {data.original_title}
          </h1>

          <p className="my-4 text-center lg:text-left">
            {data.overview}
          </p>

          {/* Genres */}
          <p className="my-7 flex flex-wrap gap-4 justify-center lg:justify-start">
            {data.genres &&
              data.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="border border-gray-700 rounded p-2"
                >
                  {genre.name}
                </span>
              ))}
          </p>

          {/* Rating */}
          <div className="flex items-center justify-center lg:justify-start">
            <svg
              className="w-4 h-4 text-yellow-300 me-1"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 22 20"
            >
              <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
            </svg>

            <p className="ms-2 text-sm font-bold">
              {data.vote_average}
            </p>

            <span className="w-1 h-1 mx-1.5 bg-gray-500 rounded-full"></span>

            <span className="text-sm font-medium underline">
              {data.vote_count} reviews
            </span>
          </div>

        </div>
      </section>
    </main>
  );
};

export default MovieDeatails;