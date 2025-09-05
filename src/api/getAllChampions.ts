import type { Champion } from "../types/champion.type";
import { apiClient } from "./apiClient";
import { useChampionStore } from "../store/championStore";

export const getAllChampions = async () : Promise<Champion[]> => {

    const {setIsError} = useChampionStore.getState();

    try {
        const response = await apiClient.get("/findall");

        if (!response || response.status !== 200 || !response.data) {
            setIsError(true);
            throw new Error("Invalid response from server");
        }

        return response.data;
    } catch (error) {
        throw new Error("Could not fetch champions from database");
    }
}