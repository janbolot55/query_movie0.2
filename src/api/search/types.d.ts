export namespace SEARCH {
  export interface GetSearchResponse {
    page: number;
    results: SearchItem[];
    total_pages: number;
    total_results: number;
  }

  export interface SearchItem {
    id: number;
    name?: string;
    title?: string;
    original_name?: string;
    first_air_date?: string;
    release_date?: string;
    poster_path?: string;
    backdrop_path?: string;
    vote_average?: number;
  }

  export interface GetSearchRequest {
    query: string;
    language?: string;
  }
}
