import React from 'react';
import Footer from '../components/CommonComponents/Footer';
import Appbar from '../components/CommonComponents/Navbars';
import Profile_Notifications from '../components/Profile/Profile_Notifications';
const ProfileNotifications = () => {
  return (
    <div>
      <Appbar />

      <Profile_Notifications />
      <Footer />
    </div>
  );
};

export default ProfileNotifications;
