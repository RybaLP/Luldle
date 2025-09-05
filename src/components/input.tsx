import { useChampionStore } from "../store/championStore";
import { guessChampion } from "../api/guessChampion";
import { useChampions } from "../hooks/useChampion";
import type { Champion } from "../types/champion.type";
import {toast} from "react-toastify";

const Input = () => {

  const championNameInput = useChampionStore(
    (state) => state.championNameInput
  );
  const setChampionNameInput = useChampionStore(
    (state) => state.setChampionNameInput
  );
  const setGuessedChampions = useChampionStore(
    (state) => state.setGuessedChampions
  );
  const guessedChampions = useChampionStore((state) => state.guessedChampions);

  const { data: champions = [] } = useChampions();

  let suggestions =
    championNameInput.length === 0
      ? []
      : champions
          .filter((champion) =>
            champion.name
              .toLocaleLowerCase()
              .startsWith(championNameInput.toLowerCase())
          )
          .filter(
            (champion) => !guessedChampions.some((g) => g.id === champion.id)
          );

  const handleSubmit = async () => {

    if(championNameInput.length === 0) {
       toast.error("Please, enter character name!");
    }


    const foundChapion = champions.find((champion) => {
      return (
        champion.name.toLowerCase() === championNameInput.trim().toLowerCase()
      );
    });

    if (foundChapion && !guessedChampions.some((c) => c.id === foundChapion.id)) {
      setGuessedChampions(foundChapion);
      let cleanedInput = championNameInput.trim();
      cleanedInput =
        cleanedInput.charAt(0).toUpperCase() + cleanedInput.slice(1);
      setChampionNameInput(cleanedInput);
      await guessChampion();
      setChampionNameInput("");
    }
  };

  const handleSuggestionClick = async (championName: string) => {
    setChampionNameInput(championName);
    const championObject: Champion | undefined = champions.find(
      (champion) => champion.name === championName
    );

    if (championObject) {
      setGuessedChampions(championObject);
      await guessChampion();
      setChampionNameInput("");
    }
  };

  return (
    <>
      <div className="flex flex-col relative w-full max-w-sm mx-auto">
        <div className="flex flex-row gap-3">
          <input
            type="text"
            className="w-full p-4 pt-5 rounded-2xl bg-gradient-to-br from-gray-800 to-blue-900/60 text-white 
            border-2 border-blue-500/40 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/30 
            placeholder:text-gray-400 transition-all duration-200 shadow-lg focus:shadow-cyan-500/20
            outline-none text-lg font-medium"
            value={championNameInput}
            onChange={(e) => setChampionNameInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />
          <button
            className=" px-4 font-bold bg-gradient-to-r from-amber-500 to-amber-600 
            text-gray-900 rounded-2xl shadow-lg hover:from-amber-400 hover:to-amber-500 
            transition-all duration-200 transform hover:scale-105 hover:shadow-amber-500/40 
            border-1 border-amber-300/50 focus:outline-none focus:ring-2 focus:ring-amber-400/70"
            onClick={handleSubmit}
          >
            Guess
          </button>
        </div>

        {suggestions?.length > 0 && (
          <ul className="absolute top-full left-0 right-0 mt-1 bg-gray-900 rounded-lg shadow-lg max-h-64 overflow-y-auto z-10 border border-gray-600">
            {suggestions.map((champion) => (
              <li
                key={champion.id}
                onClick={() => handleSuggestionClick(champion.name)}
                className="flex items-center p-3 cursor-pointer hover:bg-gray-700 transition-colors"
              >
                <img
                  src={champion.image_url}
                  alt={champion.name}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <span className="text-gray-100">{champion.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};
export default Input;
