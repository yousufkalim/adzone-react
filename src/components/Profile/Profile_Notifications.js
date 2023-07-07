import React from 'react';
import Profile_Slidebar from '../Common/Profile_Slide_Bar';
import Switch from './Switch';
import API from '../../api';
import { toast } from 'react-toastify';

const Profile_Notifications = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [notification, setNotifications] = React.useState({
    brand: user.notification_setting.brand,
    email: user.notification_setting.email,
    phone: user.notification_setting.phone,
    sale: user.notification_setting.sale
  });
  // const [allNotification, setAllNotifications] = React.useState({
  //   brand: true,
  //   email: true,
  //   phone: true,
  //   sale: true
  // });

  // React.useEffect(() => {
  //   API('put', `/users/updateNotificationSetting/${user._id}`, { notification }).then(res => {
  //     localStorage.setItem('user', JSON.stringify(res.data.user));
  //   });
  // }, [notification]);

  const handleChange = (name, value) => {
    setNotifications({ ...notification, [name]: value });
    // setAllNotifications({ ...allNotification, [name]: value });
  };

  const handleNotification = () => {
    API('put', `/users/updateNotificationSetting/${user?._id}`, { notification }).then(res => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      toast.success('successfully changed');
    });
  };

  return (
    <>
      <div className="container-fluid   ">
        <div className="row Profile_Main_Box">
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3 Profile_SideBar_Coloum  ">
            <Profile_Slidebar />
          </div>

          <div className=" col-xl-9 col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
            <div className="left">
              <div className="right">
                <div className="heading">
                  <div className="content">
                    <p className="Notifications_Title">Notifications</p>
                    <p className="Notifications_Sub_Title">
                      Many desktop publishing packages and web page editors{' '}
                    </p>
                  </div>
                  <div className="Buttonbox">
                    <button onClick={handleNotification}>Save Changes</button>
                  </div>
                </div>
                <hr style={{ width: '90%', marginLeft: '2%' }} />
                <div className="phoneDiv">
                  <div className="Profile_Notification_Phone_Number_div">
                    <div>
                      <p className="Notification_List_heading">Phone Number</p>
                      <p className="Notification_List_Sub_heading">
                        Lorem Ipsum is simply dummy text of the printing
                      </p>
                    </div>
                    <Switch
                      className="Switch"
                      defaultChecked={notification.phone}
                      onClick={handleChange}
                      name="phone"
                    />
                  </div>

                  <div className="Profile_Notification_Phone_Number_div">
                    <div>
                      <p className="Notification_List_heading mt-4">Email</p>
                      <p className="Notification_List_Sub_heading">
                        Lorem Ipsum is simply dummy text of the printing
                      </p>
                    </div>

                    <Switch
                      className="Switch "
                      defaultChecked={notification.email}
                      onClick={handleChange}
                      name="email"
                    />
                  </div>

                  <div className="Profile_Notification_Phone_Number_div">
                    <div>
                      <p className="Notification_List_heading mt-4">Sales</p>
                      <p className="Notification_List_Sub_heading">
                        Lorem Ipsum is simply dummy text of the printing
                      </p>
                    </div>

                    <Switch
                      className="Switch"
                      defaultChecked={notification.sale}
                      onClick={handleChange}
                      name="sale"
                    />
                  </div>

                  <div className="Profile_Notification_Phone_Number_div">
                    <div>
                      <p className="Notification_List_heading mt-4">Stores/Companies</p>
                      <p className="Notification_List_Sub_heading">
                        Lorem Ipsum is simply dummy text of the printing
                      </p>
                    </div>

                    <Switch
                      className="Switch"
                      defaultChecked={notification.brand}
                      onClick={handleChange}
                      name="brand"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile_Notifications;
