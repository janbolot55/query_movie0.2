import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import type { SEARCH } from "./types";

export const useGetSearchQuery = (params: SEARCH.GetSearchRequest) => {
  return useQuery<SEARCH.GetSearchResponse, Error>({
    queryKey: ["/search/multi", params],
    queryFn: async () => {
      const response = await api.get("/search/multi", { params });
      return response.data;
    },
    enabled: !!params.query, // не делать запрос если query пустой
  });
};
