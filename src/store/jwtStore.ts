import {create} from "zustand"
import type { JwtStore } from "../types/jwtStore.type"
import { persist } from "zustand/middleware"


export const useJwtStore = create<JwtStore>()(
    persist(
        (set)=>({
            jwt : null,
            setJwt : (token) => set({jwt : token}),
            clearJwt : () => set({jwt : null}),
        }),
        {
            name : "jwt-storage"
        }
    )
);