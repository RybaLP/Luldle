import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <div className='relative min-h-screen w-screen overflow-x-hidden'>
        {/* background */}
        <div className='absolute inset-0 bg-[url("/league-background.jpg")] bg-cover bg-center bg-fixed'></div>
          
          {/* shadowing */}
          <div className='absolute inset-0 bg-black/50'></div>
          
          <div className='relative z-10 overflow-y-auto'>
            <App />
          </div>
      </div>
    </BrowserRouter>
  </StrictMode>,
);