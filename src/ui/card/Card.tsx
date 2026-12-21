import type { FC } from "react";
import scss from "./Card.module.scss";
import type { SEARCH } from "./../../api/search/types";

interface CardProps {
  movie: SEARCH.SearchItem;
}

const Card: FC<CardProps> = ({ movie }) => {
  const title = movie.name || movie.title || movie.original_name;
  const date = movie.first_air_date || movie.release_date || "—";
  const img = movie.poster_path || movie.backdrop_path;

  return (
    <div className={scss.CardMainBlock}>
      <div className={scss.CardBox}>
        {img ? (
          <img src={`https://image.tmdb.org/t/p/w500${img}`} alt={title} />
        ) : (
          <div className={scss.noImage}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Image_not_available.png/330px-Image_not_available.png"
              alt="Not available"
            />
          </div>
        )}
      </div>
      <div className={scss.CardInfo}>
        <h3>{title}</h3>
        <p>Дата: {date}</p>
        <p>Рейтинг: {movie.vote_average?.toFixed(1) || "—"}</p>
      </div>
    </div>
  );
};

export default Card;
