import axios from "axios";
import type { Champion } from "../types/champion.type";
import { useChampionStore } from "../store/championStore";
import { useJwtStore } from "../store/jwtStore";

export const generateRandomChampion = async () : Promise<Champion> => {

    const {setIsInGame , setClearHistory} = useChampionStore.getState();
    const {setJwt} = useJwtStore.getState();

    try {

        console.log(import.meta.env.VITE_API_URL);

        const response = await axios.get(import.meta.env.VITE_API_URL + "/generate");

        if(response.data.jwtToken){
            const jwtToken = response.data.jwtToken;
            setJwt(jwtToken);
        }
        
        else {
            throw new Error("Could not sign jwtToken to headers ");
        }

        setIsInGame(true);
        setClearHistory();

        return response.data;

    } catch (error) {
        throw new Error("Could not generate random champion");
    }
}