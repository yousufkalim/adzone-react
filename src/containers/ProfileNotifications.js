import React from 'react'
import Footer from '../components/Common/Footer'
import Appbar from "../components/Common/Navbars";
import Profile_Notifications from '../components/Profile/Profile_Notifications'
const ProfileNotifications = () => {
    return (
        <div>
            <Appbar />

            <Profile_Notifications />
            <Footer />
        </div>
    )
}

export default ProfileNotifications;