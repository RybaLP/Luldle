import type { GuessResponse } from "../types/guessResponse.type";
import { apiClient } from "./apiClient";
import { useChampionStore } from "../store/championStore";

export const guessChampion = async () : Promise<GuessResponse>=> {
    
    const {setGuessHistory, setIsInGame, championNameInput} = useChampionStore.getState();

    const requestBody = {
        championName : championNameInput
    }

    const response = await apiClient.post("/compare", requestBody);
    const data : GuessResponse = response.data;

    if(!data) {
        return data;
    }
    
    setGuessHistory(data);
    if(response.data.correctAnswer) {
        setIsInGame(false);
    }

    return data;
}
