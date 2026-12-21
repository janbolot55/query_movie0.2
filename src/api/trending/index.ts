import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import type { Result } from "./types";

export const useTrending = () => {
  return useQuery<Result[]>({
    queryKey: ["trending"],
    queryFn: async () => {
      const response = await api.get("/trending/movie/day");
      return response.data.results as Result[];
    },
  });
};
