import { Link } from 'react-router-dom'

const ExpiredGame = () => {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="min-w-[320px] max-w-[500px] p-10 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white rounded-3xl shadow-2xl flex flex-col items-center gap-8 border-2 border-blue-500/40 backdrop-blur-md">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-serif tracking-wide text-center">
          Game Expired
        </h2>
        
        <p className="text-2xl text-center text-blue-200/90">
          Your game session has expired. Would you like to start a new game?
        </p>
        
        <div className="flex flex-row gap-6 mt-4">
          <Link to="/">
            <button className="px-8 py-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl shadow-lg transition-all transform hover:scale-105 hover:shadow-cyan-500/30 border-2 border-cyan-400/50">
              New Game
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ExpiredGame