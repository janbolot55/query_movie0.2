import type { FC } from "react";
import Card from "../../ui/card/Card";
import { usePopular } from "../popular/index";
import scss from "./Popular.module.scss";
import { useRef } from "react";

const TopPopular: FC = () => {
  const { data: movies, isLoading, error } = usePopular();
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;
  if (!movies || movies.length === 0) return <p>Нет данных</p>;

  return (
    <div className={scss.popular}>
      <div className={scss.Title}>
        <h1>Popular</h1>
      </div>

      <div className={scss.sliderWrapper}>
        <button className={scss.arrowLeft} onClick={scrollLeft}>
          &#10094;
        </button>

        <div className={scss.popularCards} ref={sliderRef}>
          {movies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>

        <button className={scss.arrowRight} onClick={scrollRight}>
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default TopPopular;
