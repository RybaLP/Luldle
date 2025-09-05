import MainMenu from '../components/mainMenu'
import HowItWorks from '../components/howItWorks';
import Info from '../components/info';

const WelcomePage = () => {
  return (
    <div className='flex flex-col items-center'>
        <MainMenu/>
        <Info/>
        <HowItWorks/>
    </div>
  )
}
export default WelcomePage;