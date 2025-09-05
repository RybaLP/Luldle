import { useChampionStore } from "../store/championStore";
import { generateRandomChampion } from "../api/generateRandomChampion";

export const restartGame = async () => {
    const {setClearGuessedChampions, setClearHistory, setIsInGame} = useChampionStore.getState();

    setClearGuessedChampions();
    setClearHistory();
    await generateRandomChampion();
    setIsInGame(true);
}