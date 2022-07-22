import React from 'react';
import Appbar from '../components/common/Navbars';
import Notifications from '../components/Notifications/Notifications';
import Footer from '../components/common/Footer';

const Notification = () => {
  return (
    <div>
        <Appbar />
        <Notifications />
        <Footer />
    </div>
  )
}

export default Notification