import Navbar from "../components/common/Navbars";
import Profile_Slidebar from "../components/common/Profile/Profile_Slidebar";
import Addetails from "../components/AddDetails/add_Details_Data";
import ColorLocation from "../assets/images/ColoredIconLocation.svg";
import Location from "../assets/images/location.svg";
import Footer from "../components/common/Footer";
import BasicModal from "../components/common/Popup";
import React from "react";

const Profile_Address = () => {
  return (
    <>
      <Navbar />
      <div className="left">
        <Profile_Slidebar />
        <div className="right">
          <div className="heading">
            <div className="content">
              <p className="address">Addresses</p>
              <p className="addressDesc">
                Many desktop publishing packages and web page editors{" "}
              </p>
            </div>
            <div className="Buttonbox">
              <BasicModal />
            </div>
          </div>

          <hr style={{ width: "90%", marginLeft: "2%" }} />

          <div className="mapAlign">
            <div className="align">
              <p className="currentLocation">Current Location</p>

              <div className="map">
                <img src={ColorLocation} />
                <p className="Side_Menu_PIA_text">
                  {Addetails[1].PIARoadJoharTownLahore}
                  <p className="Lahore">Lahore</p>
                </p>
              </div>

              <div className="otherMaps">
                <p className="otherAddresses">Other Addresses</p>

                <ol>
                  <li className="greyMap">
                    <div className="number">
                      <span>1</span>
                    </div>
                    <img src={Location} />
                    <p className="Side_Menu_PIA_text">
                      {Addetails[1].PIARoadJoharTownLahore}
                      <p className="Lahore">Lahore</p>
                    </p>
                  </li>

                  <li className="greyMap">
                    <div className="number">
                      <span>2</span>
                    </div>
                    <img src={Location} />
                    <p className="Side_Menu_PIA_text">
                      {Addetails[1].PIARoadJoharTownLahore}
                      <p className="Lahore">Lahore</p>
                    </p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="mapBox">
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6807.880480041278!2d74.2714969!3d31.443312099999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1658227823231!5m2!1sen!2s"></iframe>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile_Address;
