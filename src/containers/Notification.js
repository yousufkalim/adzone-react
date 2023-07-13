import React from "react";
import Appbar from "../components/CommonComponents/Navbars";
import Notifications from "../components/Notifications/Notifications";
import Footer from "../components/CommonComponents/Footer";

const Notification = () => {
  return (
    <div>
      <Appbar />
      <Notifications />
      <Footer />
    </div>
  );
};

export default Notification;
