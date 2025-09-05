import { create } from "zustand";
import { persist } from "zustand/middleware";  // <--- import persist
import type { ChampionStore } from "../types/championStore.type.";
import type { Champion } from "../types/champion.type";

export const useChampionStore = create<ChampionStore>()(
  persist(
    (set) => ({
      isInGame: false,
      isLoading: false,
      isError: false,

      championNameInput: "",

      guessedChampions: [],
      guessHistory: [],

      setIsInGame: (isInGame) => set({ isInGame }),
      setIsLoading: (isLoading) => set({ isLoading }),
      setIsError: (isError) => set({ isError }),
      setClearHistory: () => set({ guessHistory: [] }),

      setGuessHistory: (newGuess) =>
        set((state) => ({
          guessHistory: [...state.guessHistory, newGuess],
        })),

      setChampionNameInput: (championNameInput) =>
        set({ championNameInput }),


      setGuessedChampions: (champion: Champion) =>
      set((state) => {
        return { guessedChampions: [...state.guessedChampions, champion] };
      }),
    
      setClearGuessedChampions: () => set({ guessedChampions: [] }),
    }),
    {
      name: "champion-storage", 
    }
  )
);