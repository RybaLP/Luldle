import { useChampionStore } from "../store/championStore";

const GuessHistory = () => {
  const guessHistory = useChampionStore((state) => state.guessHistory ?? []);

  return (
    <div className="w-full max-w-6xl text-white">
      <table className="w-full border-separate border-spacing-0 rounded-2xl shadow-lg overflow-hidden">
        <thead>
          <tr className="bg-gradient-to-r from-blue-900 to-purple-900 text-gray-100 text-sm uppercase tracking-wider">
            <th className="p-3 w-[15%] min-w-[120px]">Champion</th>
            <th className="p-3 w-[10%] min-w-[80px]">Gender</th>
            <th className="p-3 w-[12%] min-w-[100px]">Position</th>
            <th className="p-3 w-[15%] min-w-[120px]">Species</th>
            <th className="p-3 w-[12%] min-w-[100px]">Resource</th>
            <th className="p-3 w-[12%] min-w-[100px]">Range Type</th>
            <th className="p-3 w-[14%] min-w-[120px]">Region</th>
            <th className="p-3 w-[10%] min-w-[100px]">Release Year</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {guessHistory.length > 0 &&
            guessHistory.map((guess, idx) => (
              <tr
                key={guess.championObject.id}
                className={`transition-colors border-black border-2 ${
                  idx % 2 === 0 ? "bg-gray-800/60" : "bg-gray-700/60"
                } hover:bg-gray-600/70`}
              >
                <td className="p-3 flex items-center gap-3 text-gray-100 font-medium max-w-[120px]">
                  <img
                    src={guess.championObject?.image_url}
                    alt={guess.championObject?.name}
                    className="w-10 h-10 rounded-full border-2 border-gray-500 flex-shrink-0"
                  />
                  <span className="truncate">{guess.championObject?.name}</span>
                </td>

                <td
                  className={`font-semibold p-2 max-w-[80px] truncate ${
                    guess.correctGender ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.gender}
                </td>

                <td
                  className={`font-semibold p-2 max-w-[100px] truncate ${
                    guess.correctPosition ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.position}
                </td>

                <td
                  className={`p-2 font-semibold max-w-[120px] truncate ${
                    guess.correctSpecy ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.specy}
                </td>

                <td
                  className={`p-2 font-semibold max-w-[100px] truncate ${
                    guess.correctResource ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.resource}
                </td>

                <td
                  className={`p-2 font-semibold max-w-[100px] truncate ${
                    guess.correctRangeType ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.range_type}
                </td>

                <td
                  className={`p-2 font-semibold max-w-[120px] truncate ${
                    guess.correctRegion ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  {guess.championObject.region}
                </td>

                <td
                  className={`p-2 font-semibold text-white text-center max-w-[100px] ${
                    guess.correctYearOfRelease ? "bg-emerald-600" : "bg-red-600"
                  }`}
                >
                  <div className="flex items-center justify-center">
                    <span>{guess.championObject.year_of_release}</span>
                    
                    {!guess.correctYearOfRelease && guess.yearHint === "UP" && (
                      <img
                        src="/strzalka_wgore.png"
                        alt="Later champion"
                        className="inline-block w-4 h-4 ml-1"
                      />
                    )}

                    {!guess.correctYearOfRelease && guess.yearHint === "DOWN" && (
                      <img
                        src="/strzalka_wdol.png"
                        alt="Earlier champion"
                        className="inline-block w-4 h-4 ml-1"
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default GuessHistory;