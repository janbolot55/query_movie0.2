import { useTrending } from "../trending/index";
import Card from "../../ui/card/Card";
import scss from "./Trending.module.scss";
import type { Result } from "./types";
import { useState, useRef } from "react";

const Trending = () => {
  const [timeWindow, setTimeWindow] = useState<"day" | "week">("day");
  const { data, isLoading, isError, error } = useTrending();

  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка: {(error as Error).message}</p>;

  return (
    <div className={scss.trending}>
      <div className={scss.Title}>
        <h1>Trending</h1>
        <div className={scss.TrendingBtn}>
          <button
            className={timeWindow === "day" ? scss.active : ""}
            onClick={() => setTimeWindow("day")}
          >
            Day
          </button>
          <button
            className={timeWindow === "week" ? scss.active : ""}
            onClick={() => setTimeWindow("week")}
          >
            Week
          </button>
        </div>
      </div>

      <div className={scss.sliderWrapper}>
        <button className={scss.arrowLeft} onClick={scrollLeft}>
          &#10094;
        </button>

        <div className={scss.trendingCards} ref={sliderRef}>
          {data?.map((movie: Result) => (
            <Card
              key={movie.id}
              movie={{
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                backdrop_path: movie.backdrop_path,
                release_date: movie.release_date,
                vote_average: movie.vote_average,
              }}
            />
          ))}
        </div>

        <button className={scss.arrowRight} onClick={scrollRight}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Trending;
