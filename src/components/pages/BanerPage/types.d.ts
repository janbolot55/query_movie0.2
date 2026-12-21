// types.d.ts
export interface Movie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string;
  first_air_date?: string; // сериалдар үчүн
  release_date?: string; // фильмдер үчүн
  name?: string; // сериал аты
  title?: string; // фильм аты
  vote_average: number;
  vote_count: number;
}

export interface Root {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}
