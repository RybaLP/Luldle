import './App.css'
import { Route, Routes} from 'react-router-dom';
import WelcomePage from './pages/welcomePage';
import { ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';
import GameSection from './pages/gameSection';

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="">
        <ToastContainer/>
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<WelcomePage/>}/>
            <Route path="/gamesection" element={<GameSection/>}/>
          </Routes>
        </div>
      </div>
    </QueryClientProvider>
  )
}
export default App;