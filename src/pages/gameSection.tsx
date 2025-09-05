import LuldleLogo from "../components/logo"
import Input from "../components/input"
import GuessHistory from "../components/guessHistory"
import { useChampionStore } from "../store/championStore"
import PlayAgain from "../components/playAgain"
import { useJwtStore } from "../store/jwtStore"
import ExpiredGame from "../components/expiredGame"

const GameSection = () => {

  const isIngame = useChampionStore((state)=>state.isInGame);
  const jwt = useJwtStore((state)=>state.jwt);

  return (
    <div className="flex flex-col items-center gap-8 min-h-screen pt-8">

        <LuldleLogo/>

        {isIngame && (
          <>
            <Input/>
          </>
        )}
        <div className="mb-20">
          <GuessHistory/>
        </div>

        {!isIngame && (
          <PlayAgain/>
        )}

        {jwt === null && (
          <ExpiredGame/>
        )}

    </div>
  )
}

export default GameSection