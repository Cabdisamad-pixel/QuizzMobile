// import { createPortal } from "react-dom"
// import UserProfile from "./profile/UserProfile"
// import { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo, faHouse, faUser } from '@fortawesome/free-solid-svg-icons'
import { MdLeaderboard } from "react-icons/md";
// import { FaTrophy } from "react-icons/fa";

import UserMenueStyle from './User.module.css';
// import Home from './Home/Home'
// import About from './About/About'
import { useNavigate } from "react-router-dom"
// import LeaderBoard from "../LeaderBoard/LeaderBoard"



const User = () => {

    const navigate = useNavigate()

    // const [navs, setNavs] = useState(0);


    const onChangeNav = () => {
        // setNavs(id)
    }
    const onChangeNavSetting = () => {
        // setNavs(id)
        navigate('/UserSetting')
    }
    const onChangeNavLeaderBoard= () => {
        // setNavs(id)
        navigate('/LeaderBoard')
    }








    return (
        <>
            <div className={UserMenueStyle.containerMenue}>

                <div className={UserMenueStyle.menue}>
                    <div className={UserMenueStyle.icon} onClick={() => onChangeNav()}><FontAwesomeIcon icon={faHouse} /></div>
                    <div className={UserMenueStyle.LeaderBoard}  onClick={onChangeNavLeaderBoard}><MdLeaderboard /></div>
                    <div className={UserMenueStyle.icon} onClick={() => onChangeNavSetting()}><FontAwesomeIcon icon={faUser} /></div>
                    <div className={UserMenueStyle.icon} onClick={() => onChangeNav()}> <FontAwesomeIcon icon={faCircleInfo} /></div>
                    
                </div>
            </div>

            <div>
                {/* {navs === 1 && <Home/>}
                {navs === 4 && <About/>}
                {navs === 3 && <UserProfile/>} */}
            </div>
        </>

    )

}

export default User