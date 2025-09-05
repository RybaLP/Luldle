const Info = () => {
  return (
    <article className="max-w-4xl mx-auto p-4 md:p-8">
      <section
        className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl shadow-2xl p-6 md:p-10 
                         border-2 border-blue-500/30 transform transition-all hover:shadow-blue-500/10 
                         hover:border-blue-400/50 backdrop-blur-sm"
      >
        <h1
          className="text-5xl font-bold text-center text-transparent bg-clip-text 
                      bg-gradient-to-r from-blue-400 to-cyan-400 mb-8 font-serif tracking-wide 
                      drop-shadow-md py-2"
        >
          Champions Quiz
        </h1>

        <div className="space-y-6 text-lg">
          <p className="text-gray-200 leading-relaxed">
            This website draws inspiration from{" "}
            <a
              href="https://loldle.net/"
              className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200 
                       underline underline-offset-4 decoration-2 decoration-cyan-400/60"
              target="_blank"
              rel="noopener noreferrer"
            >
              Loldle
            </a>
            , a fun and engaging game for fans of League of Legends.
          </p>

          <p className="text-gray-200 leading-relaxed">
            League of Legends (LoL) is a globally celebrated MOBA (Multiplayer
            Online Battle Arena) game, developed and published by Riot Games.
            Loved by millions and a cornerstone of esports, it features intense,
            strategic gameplay that has captivated players since its release in
            2009.
          </p>

          <p className="text-gray-200 leading-relaxed">
            At its core, LoL features a vast roster of over 160 unique
            champions, each with a rich backstory, distinctive playstyle, and a
            variety of skins and abilities. From cunning mages and agile
            assassins to fearless warriors and mighty tanks, every champion
            brings their own flair to the battlefield, allowing for endless
            combinations and strategic depth. The game’s dynamic environment,
            constant updates, and active community keep players engaged and
            continuously discovering new ways to play.
          </p>

          <p className="text-gray-200 leading-relaxed">
            Inspired by this creativity and the excitement of guessing
            champions, this website was born as a playful quiz experience,
            giving fans a fun way to test their knowledge and celebrate
            everything they love about League of Legends. The project is still
            evolving, and new features and improvements will continue to be
            added in the future to make the experience even more exciting for
            the community.
          </p>
        </div>
      </section>
    </article>
  );
};

export default Info;
