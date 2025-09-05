import type { GuessResponse } from "./guessResponse.type";
import type { Champion } from "./champion.type";

export type ChampionStore = {
  isInGame : boolean,
  isError : boolean,
  isLoading : boolean,

  championNameInput : string,

  guessedChampions : Champion[];
  guessHistory : GuessResponse[];

  setIsInGame : (isInGame : boolean) => void;
  setIsError : ( (isError : boolean) => void );
  setIsLoading : ( (isLoading : boolean) => void );

  setGuessHistory : (newGuess : GuessResponse ) => void;
  setClearHistory : () => void;
  
  setChampionNameInput : ((championNameInput : string) => void);
  setGuessedChampions : ( champion : Champion ) => void ;
  setClearGuessedChampions : () => void;

};