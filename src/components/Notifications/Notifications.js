import React from 'react';
import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import moment from 'moment';
import { Typography } from '@mui/material';
import JunaidJamshed from '../../assets/Notifications/JunaidJamshed.svg';
// import Breakout from '../../assets/Notifications/Breakout.svg';
// import JhonsonParks from '../../assets/Notifications/JhonsonParks.svg';
// import Shoes from '../../assets/Notifications/Shoes.svg';
import Shirt from '../../assets/Notifications/Shirt.svg';
// import Clothes from '../../assets/Notifications/Clothes.svg';
import API from '../../api';

const Notifications = () => {
  // const [seenUser, setSeenUser] = useState();
  const [today, setToday] = useState();
  const [past, setPast] = useState();
  useEffect(() => {
    getsSenByUser();
  }, []);
  const getsSenByUser = async () => {
    const userInfo = localStorage.getItem('user');
    const user = JSON.parse(userInfo);
    await API('get', `/notifications/getByUser/${user._id}`).then(res => {
      const data = res?.data.notifications;
      const todayStartDate = new Date(moment().utc().startOf('day').toDate());
      const todayEndDate = new Date(moment().utc().endOf('day').toDate());
      const oldNotifications = data?.filter(item => new Date(item.createdAt) < todayStartDate);
      const todayNotification = data?.filter(
        item =>
          new Date(item.createdAt) >= todayStartDate && new Date(item.createdAt) <= todayEndDate
      );
      // const futureNotifications = data?.filter(item => new Date(item.createdAt) >= todayEndDate);
      // setSeenUser(res?.data.notifications);
      setToday(todayNotification);
      setPast(oldNotifications);
    });
  };

  const allReadEvent = async () => {
    const userInfo = localStorage.getItem('user');
    const user = JSON.parse(userInfo);
    await API('put', `/notifications/seenByUser/${user._id}`).then(res => {
      getsSenByUser();
    });
  };

  return (
    <div className="Notifications_Div">
      <div className="Notifications_Sub_Div">
        <div className="Notifications_Heading">
          <p style={{ margin: '0' }} className="Noti_p">
            Notifications
          </p>
        </div>
        <div className="Notifications_Sub_Heading">
          <div>
            <Typography>
              <span className="Noti_span">
                Many desktop publishing packages and web page editors
              </span>
            </Typography>
          </div>
          <div className="Notifications_Button_Div">
            <Button variant="outlined" className="Notifications_Button" onClick={allReadEvent}>
              Mark all as read
            </Button>
          </div>
        </div>
        <div className="Notifications_Line">
          <hr />
        </div>
        <div className="Notifications_cards">
          <div className="Notifications_Cards_Heading">
            <p>Today</p>
          </div>
          {today?.length > 0 ? (
            today?.map(val => {
              return (
                <>
                  <div className="Notifications_Cards_Div">
                    <div className="Notifications_Cards_Sub_Div">
                      <div className="Notifications_Image">
                        <img className="Notifications_Card_Image" src={JunaidJamshed} alt="/" />
                      </div>
                      <div className="Notifications_Text">
                        <Typography>
                          <h4> {val?.title}</h4>
                          <span className="grand_p">{val?.description}</span>
                        </Typography>
                      </div>
                    </div>

                    {/* <div className="Notifications_Review">
                    <span>Review</span>
                  </div> */}
                  </div>
                </>
              );
            })
          ) : (
            <div>No data </div>
          )}
        </div>
        <div className="Notifications_Line">
          <hr />
        </div>
        <div className="Notifications_cards">
          <div className="Notifications_Cards_Heading">
            <p>Past</p>
          </div>
          {past?.length > 0 ? (
            past?.map(crntValue => {
              // {past?.map(crntValue => {
              return (
                <>
                  <div className="Notifications_Cards_Div">
                    <div className="Notifications_Cards_Sub_Div">
                      <div className="Notifications_Image">
                        <img className="Notifications_Card_Image" src={Shirt} alt="/" />
                      </div>
                      <div className="Notifications_Text">
                        <Typography>
                          <h4>{crntValue.title}</h4>
                          <span className="grand_p">{crntValue?.description}</span>
                        </Typography>
                      </div>
                    </div>
                    {/* <div className="Notifications_Review">
                    <span>Review</span>
                  </div> */}
                  </div>
                </>
              );
            })
          ) : (
            <div>No data </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
