import React from "react";
import Appbar from "../components/Common/Navbars";
import Notifications from "../components/Notifications/Notifications";
import Footer from "../components/Common/Footer";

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
