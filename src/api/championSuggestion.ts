import { apiClient } from "./apiClient";
import { useChampionStore } from "../store/championStore";
import type { Champion } from "../types/champion.type";

const championSuggest = async (championNameFragment : string) : Promise<Champion[]> => {

    const { setIsLoading, setIsError } = useChampionStore.getState();
    setIsLoading(true);
    setIsError(false);

    try {
        const response = await apiClient.get(`/suggest?name=${championNameFragment}`);
        return response.data.suggestChampionResponse;

    } catch (error) {
        setIsError(true);
        throw new Error("Could not fetch suggested champions");        
    }
    finally {
        setIsLoading(false);
    }
}
export default championSuggest;