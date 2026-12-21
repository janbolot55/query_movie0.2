import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import type { Movie } from "./types";

export const usePopular = () => {
  return useQuery<Movie[]>({
    queryKey: ["popular"],
    queryFn: async () => {
      const response = await api.get("/movie/popular", {
        params: { language: "en-US", page: 1 },
      });
      return response.data.results as Movie[];
    },
  });
};
