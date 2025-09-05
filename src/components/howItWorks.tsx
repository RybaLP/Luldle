const HowItWorks = () => {
  return (
    <div className='mt-12 mx-auto max-w-4xl p-4 md:p-6'>
      <section className='bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl 
                         shadow-2xl p-6 md:p-10 border-2 border-blue-500/30 
                         transform transition-all hover:shadow-blue-500/10 
                         hover:border-blue-400/50 backdrop-blur-sm'>
        
        <h2 className='text-4xl font-bold mb-8 text-center text-transparent bg-clip-text 
                      bg-gradient-to-r from-blue-400 to-cyan-400 font-serif tracking-wide'>
          How it works?
        </h2>
        
        <div className='space-y-6 text-lg text-gray-200 leading-relaxed'>
          <p>
            This is a guessing game where you try to identify a random League of Legends champion. 
            Simply enter a champion's name, and the game will provide feedback.
          </p>
          
          <div className='my-6 border-t border-blue-500/30 pt-6'>
            <p className='flex items-center mb-4'>
              A <span className="cursor-pointer bg-emerald-400/90 text-white text-center rounded-lg font-semibold mx-2 
                                shadow-lg shadow-emerald-400/20 border border-emerald-300/50">
                green background
              </span> means your guess has a matching characteristic (e.g., gender, role, or resource) 
              with the hidden champion.
            </p>
            
            <p className='flex items-center'>
              A <span className="bg-red-600/90 text-white px-2 py-1 text-center cursor-pointer rounded-lg font-semibold mx-2 
                                shadow-lg shadow-red-600/20 border border-red-400/50">
                red background
              </span> means there is no match for that characteristic.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-8 pt-6 border-t border-blue-500/30">
          <img 
            src="/howitworks.PNG" 
            alt="A screenshot showing how the game works with green and red indicators." 
            className="rounded-xl shadow-2xl mx-auto border-2 border-blue-500/30 
                      transform transition-transform hover:scale-105" 
          />
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;