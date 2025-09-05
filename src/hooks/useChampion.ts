import { useQuery } from "@tanstack/react-query";
import { getAllChampions } from "../api/getAllChampions";
import type { Champion } from "../types/champion.type";

export const useChampions = () => {
    return useQuery <Champion[]> ({
        queryKey : ["champions"],
        queryFn : getAllChampions,
    });
}