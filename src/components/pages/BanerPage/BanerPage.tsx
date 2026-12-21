// Banner.tsx
import { useState, useEffect } from "react";
import type { FC } from "react";

import { FaStar } from "react-icons/fa";
import { MdMovieCreation } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api";
import type { Movie } from "./types";
import scss from "./BanerPage.module.scss";

const BannerPages: FC = () => {
  const { data: movies, isLoading } = useQuery<Movie[]>({
    queryKey: ["topRatedMovies"],
    queryFn: async () => {
      const res = await api.get("/movie/top_rated", {
        params: { language: "en-US", page: 1 },
      });
      return res.data.results as Movie[];
    },
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [movies]);

  if (isLoading || !movies) return <p>Загрузка...</p>;

  const movie = movies[currentIndex];
  const title =
    movie.title || movie.name || movie.original_name || "Без названия";
  const date = movie.release_date || movie.first_air_date || "—";

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % movies.length);

  return (
    <div
      className={scss.BanerMainBlock}
      style={{
        backgroundImage: movie.backdrop_path
          ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
          : undefined,
      }}
    >
      <div className={scss.overlay}></div>

      <div className={scss.BanerContent}>
        <div className={scss.headlineBaner}>
          <div className={scss.chip}>Фильм</div>
          <div className={scss.chip}>{movie.adult ? "18+" : "0+"}</div>
          <div className={scss.chip}>{date.slice(0, 4)}</div>
          <div className={scss.chip}>
            {movie.original_language.toUpperCase()}
          </div>
        </div>

        <div className={scss.TitleBaner_and_Deadline}>
          <h1>{title}</h1>
          <p>{movie.overview}</p>
        </div>

        <div className={scss.Rating}>
          <span>
            <FaStar className={scss.starIcon} /> {movie.vote_average.toFixed(1)}
          </span>
          <span>
            <MdMovieCreation className={scss.movieIcon} /> {movie.vote_count}
          </span>
        </div>

        <div className={scss.BanerBtns}>
          <button>Перейти к фильму</button>
          <button>Избранное</button>
        </div>
      </div>

      {movie.poster_path && (
        <div className={scss.BanerImage}>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={title}
          />
        </div>
      )}

      {/* Навигация < > */}
      <button className={scss.prev} onClick={prevSlide}>
        &#10094;
      </button>
      <button className={scss.next} onClick={nextSlide}>
        &#10095;
      </button>

      {/* Доттор */}
      <div className={scss.carouselDots}>
        {movies.map((_, idx) => (
          <span
            key={idx}
            className={idx === currentIndex ? scss.activeDot : ""}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerPages;
