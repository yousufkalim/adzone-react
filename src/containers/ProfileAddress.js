import React, { useState } from 'react';
import Navbar from '../components/Common/Navbars';
// import Profile_Slidebar from '../components/Common/Profile/Profile_Slidebar';
import Addetails from '../components/AddDetails/add_Details_Data';
import ColorLocation from '../assets/images/ColoredIconLocation.svg';
import Location from '../assets/images/location.svg';
import Footer from '../components/Common/Footer';
import BasicModal from '../components/Common/Popup';
import Profile_Slidebar from '../components/Common/Profile_Slide_Bar';
import Api from '../api';
import { toast } from 'react-toastify';

const Profile_Address = () => {
  const [location, setlocation] = useState({ lat: 50.2276, lng: 2.2137 });

  const [allAddresses, setAllAddresses] = useState([]);
  const [city, setCity] = useState('');
  const [address, setAddress] = useState({
    label: '',
    lat: '',
    lng: ''
  });
  console.log('locatation console', allAddresses);
  // Getting all Addresses
  const handleGetAddress = async ({ target }) => {
    setCity(target.value);
    const data = await Api('get', `/address/getAddress?text=${target.value}`);
    console.log('Find Address ', data);
    setAllAddresses(data.data?.results);
  };
  // Handling Address Change
  const handleAddressChange = async value => {
    console.log('Target ', value);
    if (value) {
      const selectedAddress = allAddresses.find(a => a.area === value);
      console.log('ADDRSSSS ', selectedAddress);
      setAddress(selectedAddress);
    } else {
      setAddress({
        area: '',
        lat: '',
        lng: ''
      });
    }
  };

  console.log('Select Address ', address);
  console.log('Find address ', city);

  // On Submit handler
  const handleSubmit = () => {
    if (address.label.length < 1) {
      toast.error('Select Address or enable location');
    } else {
      setlocation({
        lat: address.lat,
        lng: address.lng
      });
      // getFilteredVendors({
      //   lat: address.lat,
      //   lng: address.lng,
      // });

      localStorage.setItem('address', JSON.stringify([address.lat, address.lng]));
    }
  };
  return (
    <>
      <Navbar />
      <div className="row Profile_Main_Box">
        <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3  Profile_SideBar_Coloum">
          {/* -------Profile Side Bar------- */}
          <Profile_Slidebar />
        </div>
        <div className=" col-xl-9  col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
          <div className="left">
            <div className="right">
              <div className="heading">
                <div className="content">
                  <p className="address">Addresses</p>
                  <p className="addressDesc">
                    Many desktop publishing packages and web page editors{' '}
                  </p>
                </div>
                <div className="Buttonbox">
                  <BasicModal
                    address={address}
                    setAddress={setAddress}
                    setAllAddresses={setAllAddresses}
                    city={city}
                    setCity={setCity}
                    allAddresses={allAddresses}
                    handleSubmit={handleSubmit}
                    handleGetAddress={handleGetAddress}
                    handleAddressChange={handleAddressChange}
                  />
                </div>
              </div>

              <hr style={{ width: '90%', marginLeft: '2%' }} />

              <div className="mapAlign">
                <div className="align">
                  <p className="currentLocation">Current Location</p>

                  <div className="map">
                    <img src={ColorLocation} className="map_img" />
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
                        <img src={Location} className="map_img" />
                        <p className="Side_Menu_PIA_text">
                          {Addetails[1].PIARoadJoharTownLahore}
                          <p className="Lahore">Lahore</p>
                        </p>
                      </li>

                      <li className="greyMap">
                        <div className="number">
                          <span>2</span>
                        </div>
                        <img src={Location} className="map_img" />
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
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile_Address;
