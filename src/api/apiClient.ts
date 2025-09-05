import axios from "axios"
import { useJwtStore } from "../store/jwtStore";
import { useChampionStore } from "../store/championStore";

export const apiClient = axios.create({
    baseURL : import.meta.env.VITE_API_URL,
    withCredentials : true,
    headers : {"Content-Type" : "application/json"}
});

apiClient.interceptors.request.use(config => {
    const {jwt} = useJwtStore.getState();
    if (jwt && config.url !== "/generate"){
        config.headers.Authorization = `Bearer ${jwt}`
    }

    return config;
})

apiClient.interceptors.response.use(
    (resposne) => resposne,
    (error) => {
        if(error.response?.status === 401 || error.response?.status === 403) {
            useJwtStore.getState().clearJwt();

            useChampionStore.getState().setClearHistory();
            useChampionStore.getState().setClearGuessedChampions();
            useChampionStore.getState().setIsInGame(false);
            useChampionStore.getState().setChampionNameInput("");
        }
        return Promise.reject(error);
    }
);