import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import type { Result } from "./types";

export const usePopular = () => {
  return useQuery<Result[]>({
    queryKey: ["popular"],
    queryFn: async () => {
      const response = await api.get("/movie/popular", {
        params: { language: "en-US", page: 1 },
      });
      return response.data.results as Result[];
    },
  });
};
