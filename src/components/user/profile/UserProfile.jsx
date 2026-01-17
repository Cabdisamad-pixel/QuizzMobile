
import UserProfileStyle from './UserProfile.module.css';
import {
    FaUser,
    FaShieldAlt,
    FaBell,
    FaLock,
    FaCreditCard,
    FaQuestionCircle,
    FaInfoCircle,
    FaTrash,
    FaWifi,
    FaFlag,
    FaUserPlus,
    FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from 'react-router-dom';

const UserProfile = (props) => {

    const navigate = useNavigate()

    const logOutUser = () => {

        navigate('/Auth')
    }

    const editProfileTouchHandler = () => {
        navigate('/editProfile')
    }


    const Section = ({ title, children }) => (
        <div className={UserProfileStyle.section}>
            <p className={UserProfileStyle.sectionTitle}>{title}</p>
            <div className={UserProfileStyle.card}>{children}</div>
        </div>
    );

    const Item = ({ icon, label, danger }) => (
        <div className={`${UserProfileStyle.item} ${danger ? UserProfileStyle.danger : ""}`}>
            <div className={UserProfileStyle.icon}>{icon}</div>
            <span className={UserProfileStyle.label}>{label}</span>
        </div>
    );


    return (
        <div className={UserProfileStyle.container}>
            <h2 className={UserProfileStyle.title}>Settings</h2>

            {/* Account */}
            <Section title="Account">
                
                <div onClick={editProfileTouchHandler}><Item icon={<FaUser />} label="Edit profile" /></div>
                <Item icon={<FaShieldAlt />} label="Security" />
                <Item icon={<FaBell />} label="Notifications" />
                <Item icon={<FaLock />} label="Privacy" />
            </Section>

            {/* Support & About */}
            <Section title="Support & About">
                <Item icon={<FaCreditCard />} label="My Subscription" />
                <Item icon={<FaQuestionCircle />} label="Help & Support" />
                <Item icon={<FaInfoCircle />} label="Terms and Policies" />
            </Section>

            {/* Cache & Cellular */}
            <Section title="Cache & Cellular">
                <Item icon={<FaTrash />} label="Free up space" />
                <Item icon={<FaWifi />} label="Data Saver" />
            </Section>

            {/* Actions */}
            <Section title="Actions">
                <Item icon={<FaFlag />} label="Report a problem" />
                <Item icon={<FaUserPlus />} label="Add account" />
                <div onClick={logOutUser}><Item icon={<FaSignOutAlt />} label="Log out" danger /></div>
            </Section>
        </div>
    );


    



}


export default UserProfile