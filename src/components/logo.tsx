import { Link } from "react-router-dom"

const LuldleLogo = () => {
  return (
    <Link to={"/"} className="hover:cursor-pointer transition-transform duration-300 hover:scale-105">
        <img src="/luldleLogo.png" alt="Luldle Logo" width={'340px'}/>
    </Link>
  )
}
export default LuldleLogo