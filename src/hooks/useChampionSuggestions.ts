import { useQuery } from "@tanstack/react-query";
import type { Champion } from "../types/champion.type";
import championSuggest from "../api/championSuggestion";

export const useChampionSuggestions = (nameFragment: string) => {
  return useQuery<Champion[]>({
    queryKey: ["champion-suggestions", nameFragment],
    queryFn: () => championSuggest(nameFragment),
    enabled: !!nameFragment, 
    staleTime: 1000 * 30, 
  });
};
