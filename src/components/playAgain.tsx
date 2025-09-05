import { Link } from "react-router-dom";
import { restartGame } from "../services/restartGame";
import { useChampionStore } from "../store/championStore";

const PlayAgain = () => {
  const guessHistory = useChampionStore((state) => state.guessHistory);
  const lastGuess = guessHistory.at(-1);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="min-w-[320px] max-w-[500px] p-10 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white rounded-3xl shadow-2xl flex flex-col items-center gap-8 border-2 border-blue-500/40 backdrop-blur-md">
        <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-serif tracking-wide">
          Congratulations!
        </h2>

        {lastGuess && (
          <div className="flex flex-col items-center gap-4 bg-blue-800/30 p-6 rounded-2xl border border-blue-500/30 w-full">
            <p className="text-xl text-blue-200">
              You guessed in <span className="font-bold text-cyan-300">{guessHistory.length}</span> attempt
              {guessHistory.length !== 1 ? 's' : ''}
            </p>
            
            <div className="flex flex-col items-center gap-3 mt-2">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                {lastGuess.championObject.name}
              </h3>
              
              <div className="relative">
                <img 
                  src={lastGuess.championObject.image_url} 
                  alt={lastGuess.championObject.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-amber-400/50 shadow-lg"
                />
                <div className="absolute inset-0 rounded-full border-2 border-amber-200/30 shadow-inner"></div>
              </div>
            </div>
          </div>
        )}
        
        <p className="text-2xl text-center text-blue-200/90 mt-4">
          Do you want to play again?
        </p>
        
        <div className="flex flex-row gap-6 mt-4">
          <button 
            className="px-8 py-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl shadow-lg transition-all transform hover:scale-105 hover:shadow-cyan-500/30 border-2 border-cyan-400/50"
            onClick={restartGame}
          >
            Yes
          </button>
          
          <Link to={"/"}> 
            <button className="px-8 py-3 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl shadow-lg transition-all transform hover:scale-105 hover:shadow-pink-500/30 border-2 border-pink-400/50">
              No
            </button>
          </Link> 
        </div>
      </div>
    </div>
  )
}

export default PlayAgain