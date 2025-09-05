import { useMutation } from "@tanstack/react-query";
import { guessChampion } from "../api/guessChampion";

export const useGuessChampion = () => {
    return useMutation({
        mutationFn : guessChampion,
    })
}