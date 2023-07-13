/* eslint-disable react/jsx-pascal-case */
/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/alt-text */
// Init
import React, { useEffect, useState } from 'react';

// Importing Components
import Appbar from '../CommonComponents/Navbars';
import Footer from '../CommonComponents/Footer';

import trendingTag from '../../assets/Popular_Sales_Cards_Data/trendingTag.svg';
import heartIcon from '../../assets/Popular_Sales_Cards_Data/Heart.svg';
import locationIconCard from '../../assets/Popular_Sales_Cards_Data/locationIconCard.svg';
import FillHeart from '../../assets/Popular_Store_Cards_Data/fillHeartIcon.svg';
import picture from '../../assets/chooseInterest/Picture.svg';

import Trending_Header from '../TrendingCard/TrendingHeader';
import { mediaUrl } from '../../config';
import { useHistory } from 'react-router-dom';

import API from '../../api';
import { Grid } from '@mui/material';
import moment from 'moment';

// Home Component
function TrendingCard(props) {
  const [getTrendingAdss, setGetTrendingAdss] = React.useState();

  const [lat, setLat] = useState();
  const [state, setState] = React.useState({});
  const [distance, setDistance] = useState('');
  const [long, setLong] = useState();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  // console.log('getTrendingAdss', getTrendingAdss);

  const getAllTrendingAddss = async () => {
    await API('get', `/ads`).then(res => {
      // console.log('Api_Data', res.data.ad);
      setGetTrendingAdss(res?.data?.ad);
    });
  };
  useEffect(() => {
    getAllTrendingAddss();
  }, []);

  const toggleDrawer = (anchor, open) => event => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const addToFavorite = _id => {
    API('put', `/users/Addtofavourite/${user._id}`, { favid: _id }).then(res => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    });
  };
  const removeFromFavorite = _id => {
    API('put', `/users/RemoveFavourites/${user._id}`, { favid: _id }).then(res => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    });
  };

  const newLocation = async _id => {
    await API('get', `/stores/getOneStore?lat=${lat}&lng=${long}&brand=${_id}`).then(res => {
      // console.log(res, 'gerResponse');
      setDistance(res?.data?.resp);
      // console.log(res?.data?.resp, 'res?.data?.resp');
    });
    // .catch(err => {
    //   console.log(err);
    // });
  };
  const history = useHistory();

  const handleDistance = item => {
    // console.log('brand id is', item?.brand?._id);
    newLocation(item?.brand?._id);
  };
  const Navigate = _id => {
    history.push(`/adddetails/${_id}`);
  };

  return (
    <div>
      <Appbar />
      <Trending_Header />
      {/* <div>
        {getTrendingAdss?.map(obj => {
          return <div className="cardsPaddingCss storMargin">{obj?.name}</div>;
        })}
      </div> */}
      <div className="trending_main_div">
        <div className="trending_sub_div">
          <Grid container spacing={2} className="Popualar_Sales_Cards_Div">
            {getTrendingAdss?.map(obj => {
              return (
                <Grid
                  item
                  sx={12}
                  md={3}
                  lg={2.4}
                  onClick={e => {
                    handleDistance(obj);
                    if (props?.handleNavigate) {
                      props?.handleNavigate(obj._id);
                    }
                    if (props?.getAddDetailById) {
                      props?.getAddDetailById(obj);
                    }
                    Navigate(obj?._id);
                  }}
                  className="gridddd">
                  <div className="salesMain">
                    <div className="cardImageMain">
                      <div className="cardImageGradient"></div>
                      <div className="cardImageDiv">
                        <img
                          // src={mediaUrl + obj?.picture}
                          src={obj?.picture ? mediaUrl + obj?.picture : picture}
                          alt="ads"
                        />
                      </div>
                      <div className="cardImageIcons">
                        {obj?.views > 3 ? (
                          <>
                            <div className="cardTagDiv">
                              <img className="cardTag" src={trendingTag} />
                            </div>
                          </>
                        ) : (
                          <></>
                        )}
                        <div className="cardHeartIconDiv">
                          <img
                            className="cardHeartIcon"
                            src={user?.favourites?.ads?.includes(obj?._id) ? FillHeart : heartIcon}
                            onClick={e => {
                              e.stopPropagation();
                              user?.favourites?.ads?.includes(obj?._id)
                                ? removeFromFavorite(obj?._id)
                                : addToFavorite(obj?._id);
                            }}
                          />
                        </div>
                      </div>
                      <div className="discountText">
                        <div className="discountTextDiv">
                          <h1>{obj?.sale_description}</h1>
                          <div className="distanceDiv">
                            <div className="date">
                              <h2>
                                {`${moment(obj?.sale_date?.start_date).format('DD')}- ${moment(
                                  obj?.sale_date?.end_date
                                ).format('DD MMMM')} `}
                              </h2>
                            </div>
                            <div className="distance">
                              <img src={obj?.distance} alt="distance" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cardText">
                      <div className="cardTextDiv">
                        <h1>{obj?.brand?.name}</h1>
                        <div className="card_Text_Location_Icon">
                          <img src={locationIconCard} />
                          &nbsp;
                          <div className="card_Text_Location_Text">
                            {obj?.brand?.stores?.[0]?.location?.area ?? 'XYZ'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Grid>
              );
            })}
          </Grid>
        </div>
      </div>

      <Footer />
    </div>
  );
}
export default TrendingCard;
