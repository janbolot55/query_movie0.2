import { useState, useEffect, FC } from "react";
import { CgClose } from "react-icons/cg";
import scss from "./SearchModal.module.scss";
import { useGetSearchQuery } from "./index";
import type { SEARCH } from "./types";

interface Props {
  onClose: () => void;
}

const SearchModal: FC<Props> = ({ onClose }) => {
  const [searchValue, setSearchValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(searchValue), 500);
    return () => clearTimeout(handler);
  }, [searchValue]);

  const { data, isLoading, error } = useGetSearchQuery({
    query: debouncedValue,
    language: "en-En",
  });

  return (
    <div className={scss.modal}>
      <div className={scss.modalContent}>
        <div className={scss.header}>
          <h1>ПОИСК ФИЛЬМОВ И СЕРИАЛОВ</h1>
          <CgClose className={scss.close} onClick={onClose} />
        </div>

        <input
          type="text"
          placeholder="Введите запрос"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        <div className={scss.results}>
          {isLoading && <p>Загрузка...</p>}
          {error && <p>Ошибка: {error.message}</p>}
          {data?.results?.length === 0 && !isLoading && (
            <p>Ничего не найдено</p>
          )}
          {data?.results?.map((item: SEARCH.SearchItem) => (
            <MovieItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

const MovieItem: FC<{ item: SEARCH.SearchItem }> = ({ item }) => {
  const title = item.name || item.title || item.original_name || "Без названия";
  const date = item.first_air_date || item.release_date || "—";
  const img = item.poster_path || item.backdrop_path;

  return (
    <div className={scss.movieItem}>
      {img ? (
        <img src={`https://image.tmdb.org/t/p/w200${img}`} alt={title} />
      ) : (
        <div className={scss.noImage}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Image_not_available.png/330px-Image_not_available.png"
            alt="Not available"
          />
        </div>
      )}
      <div className={scss.title}>
        <h3>{title}</h3>
        <h2>Дата: {date}</h2>
        <p>Рейтинг: {item.vote_average?.toFixed(1) || "—"}</p>
      </div>
    </div>
  );
};

export default SearchModal;
