export type JwtStore = {
    jwt : string | null;
    setJwt : (token : string | null) => void;
    clearJwt : () => void;
}