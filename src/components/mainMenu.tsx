import { Link } from 'react-router-dom';
import { generateRandomChampion } from '../api/generateRandomChampion';
import { useChampionStore } from '../store/championStore';
import { restartGame } from '../services/restartGame';
import LuldleLogo from './logo';

const MainMenu = () => {
  const handleGenerateChampion = async () => {
    restartGame();
    await generateRandomChampion();
  };

  const isInGame = useChampionStore((state) => state.isInGame);

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <LuldleLogo />
      </div>

      <div className="rounded-3xl shadow-2xl p-10 border-2 border-amber-400/30 max-w-2xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500 mb-10 font-serif tracking-wide drop-shadow-lg text-center">
          Practice guessing
          <br />
          characters from
          <br />
          League of Legends
          <br />
          <br />
        </h1>

        <div className="flex flex-col gap-8 mt-5">
          <Link to="/gamesection" className="block">
            <button
              onClick={handleGenerateChampion}
              className="w-full py-6 text-3xl font-bold text-gray-900 bg-gradient-to-r from-amber-400 to-amber-500 rounded-2xl shadow-lg transition-all transform hover:scale-105 hover:shadow-amber-500/30 hover:bg-gradient-to-r hover:from-amber-300 hover:to-amber-400 border-2 border-amber-300/50"
            >
              Let's guess character!
            </button>
          </Link>

          {isInGame && (
            <Link to="/gamesection" className="block">
              <button className="w-full py-6 text-3xl font-bold text-amber-300 bg-gradient-to-r from-blue-800/70 to-blue-900/70 rounded-2xl shadow-lg border-2 border-amber-400/50 transition-all transform hover:scale-105 hover:shadow-amber-400/20 hover:bg-gradient-to-r hover:from-blue-700/70 hover:to-blue-800/70">
                Continue
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainMenu;