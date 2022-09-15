import React, { useEffect, useState } from 'react';
import hearticon from '../../assets/Hearticon.svg';
import pinkarrow from '../../assets/pinkarrow.svg';
import locationgrey from '../../assets/locationgrey.svg';
import band1 from '../../assets/Profilejj.svg';
import Storeimg1 from '../../assets/cardstoreimg1.svg';
import trendingtag from '../../assets/trendingTAG.svg';
import { useHistory } from 'react-router-dom';
import FillHeart from '../../assets/Popular_Store_Cards_Data/fillHeartIcon.svg';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import API from '../../api';

const Sliderlocation = (props) => {
  let [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const ref = React.useRef();
  const history = useHistory();

  const [state, setState] = React.useState({});

  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 2560, min: 1024 },
      items: 3.3,
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 700, min: 0 },
      items: 1,
    },
  };
  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType },
    } = rest;

    return <button onClick={() => onClick()} />;
  };
  const Navigtae = (_id) => {
    history.push(`/storedetail/${_id}`);
  };
  const addToFavorite = (_id) => {
    API('put', `/users/Addtofavourite/${user._id}`, { favid: _id }).then((res) => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    });
  };
  const removeFromFavorite = (_id) => {
    API('put', `/users/RemoveFavourites/${user._id}`, { favid: _id }).then((res) => {
      localStorage.setItem('user', JSON.stringify(res.data.user));

      setUser(res.data.user);
    });
  };
  return (
    <>
      <div className='container-fluid  mt-5 allStore'>
        <div className='row'>
          {props?.data?.map((obj) => {
            return (
              <div className='col'>
                <p className='you_May' style={{ paddingLeft: '2%', textTransform: 'capitalize' }}>
                  {obj._id}
                </p>
                <div>
                  <div className='Loaction_Slider_Main_Div'>
                    <Carousel
                      partialVisible={false}
                      responsive={responsive}
                      infinite={true}
                      arrows={true}
                      renderArrowNext={true}
                      // autoPlay={true}
                      className='py-3'
                    >
                      {obj?.data?.map((item) => {
                        return (
                          <div className='container   Store_Slider_one  border-danger'>
                            <div
                              className=' StoreCard_Card '
                              onClick={() => {
                                props.setState(true);
                              }}
                            >
                              <div style={{ position: 'relative' }}>
                                <div
                                  style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    background: ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)',
                                  }}
                                ></div>

                                {/* <img src={hearticon} class='cardHeartStore' alt='...' /> */}
                                {console.log(user?.favourites?.brands)}
                                {console.log(item._id, 'kjhgf')}
                                <div className='storeHeartIconDiv'>
                                  <img
                                    className='storeHeartIcon'
                                    src={
                                      user?.favourites?.brands.filter((_) => _ == item._id)?.length == 1 ? FillHeart : hearticon
                                    }
                                    onClick={() =>
                                      user?.favourites?.brands.filter((_) => _ == item._id)?.length == 1
                                        ? removeFromFavorite(item._id)
                                        : addToFavorite(item._id)
                                    }
                                  />
                                </div>
                                {item.views > 2 && <img src={trendingtag} class='trending_Card_Tag' />}

                                <img src={Storeimg1} class='card-img-top' alt='...' />
                              </div>

                              <div
                                class='card-body '
                                style={{
                                  marginTop: '2%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                }}
                              >
                                <div className='d-flex '>
                                  <img src={band1} style={{ width: '90%' }} alt='...' />
                                </div>
                                <div
                                  style={{
                                    width: '85%',
                                    textAlign: 'left',
                                  }}
                                >
                                  <h5 className='band_Name'>{item.name}</h5>
                                  <div className='alignDescription' style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        width: '100%',
                                      }}
                                    >
                                      <img style={{ marginTop: '-2%' }} src={locationgrey} />

                                      <p class='card-text g1Market'>
                                        {item.stores.location.area}, {item.stores.location.city}
                                      </p>
                                    </div>
                                    <div
                                      className='d-flex justify-content-between'
                                      onClick={() => Navigtae(item._id)}
                                      style={{ cursor: 'pointer' }}
                                    >
                                      <img
                                        src={pinkarrow}
                                        style={{
                                          width: '100%',
                                          marginTop: '0',
                                          display: 'flex',
                                        }}
                                        alt='...'
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </Carousel>
                    <div className='opacity3'></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className='mt-5'></div>
      <Drawer anchor={'K'} open={state['K']} onClose={toggleDrawer('K', false)}></Drawer>
    </>
  );
};
export default Sliderlocation;
