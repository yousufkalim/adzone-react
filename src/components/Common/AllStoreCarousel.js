import React from 'react';
import hearticon from '../../assets/Hearticon.svg';
import AllStoreCardArrow from '../../assets/pinkarrow.svg';
import locationgrey from '../../assets/locationgrey.svg';
import trendingtag from '../../assets/trendingTAG.svg';
import picture from '../../assets/chooseInterest/Picture.svg';

import { mediaUrl } from '../../config';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import { useHistory } from 'react-router-dom';

const Sliderlocation = props => {
  const ref = React.useRef();

  const [state, setState] = React.useState({});

  const toggleDrawer = (anchor, open) => event => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 2560, min: 1024 },
      items: props.superLargeDesktopitems ? props.superLargeDesktopitems : 3.5
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: props.desktopitems ? props.desktopitems : 3
    },
    tablet: {
      breakpoint: { max: 700, min: 500 },
      items: props.tabletitems ? props.tabletitems : 2
    },
    mobile: {
      breakpoint: { max: 500, min: 0 },
      items: props.mobileitems ? props.mobileitems : 1
    }
  };

  const history = useHistory();
  const Navigate = _id => {
    history.push(`/storedetail/${_id}`);
    // window.location.reload();
  };

  return (
    <>
      <div className="container-fluid  mt-5 allStore">
        <div>
          {props?.data?.map(obj => {
            return (
              <div className="col">
                <p
                  className="you_May you_May_Store"
                  style={{ paddingLeft: '2%', textTransform: 'capitalize' }}>
                  {obj._id}
                </p>
                <div>
                  <div className="Loaction_Slider_Main_Div">
                    <Carousel
                      partialVisible={false}
                      responsive={responsive}
                      infinite={true}
                      arrows={true}
                      renderArrowNext={true}
                      // autoPlay={true}
                      className="cursl_menu">
                      {obj?.data?.map(item => {
                        return (
                          <div
                            onClick={() => Navigate(item?._id)}
                            className="container Store_Slider_one border-danger"
                            style={{ paddingLeft: '0' }}>
                            <div
                              className="StoreCard_Card "
                              onClick={() => {
                                props.setState(true);
                              }}>
                              <div className="Loaction_slider_Image_Box">
                                <div
                                  style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    background:
                                      ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
                                  }}></div>

                                <img src={hearticon} class="cardHeartStore" alt="..." />
                                {item.views > 2 && (
                                  <img src={trendingtag} class="trending_Card_Tag" />
                                )}
                                <img
                                  // src={mediaUrl + item?.stores?.picture}
                                  src={
                                    item?.stores?.picture
                                      ? mediaUrl + item?.stores?.picture
                                      : picture
                                  }
                                  class="card_Image"
                                  alt="..."
                                />
                              </div>

                              <div
                                class="card-body "
                                style={{
                                  marginTop: '2%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between'
                                }}>
                                <div className="storeIconDiv">
                                  <img
                                    src={mediaUrl + obj.picture}
                                    style={{ width: '90%' }}
                                    alt=""
                                  />
                                </div>
                                <div
                                  style={{
                                    width: '85%',
                                    textAlign: 'left'
                                  }}>
                                  <h5 className="band_Name">{item.name}</h5>
                                  <div
                                    className="alignDescription"
                                    style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        width: '100%'
                                      }}>
                                      <img style={{ marginTop: '-2%' }} src={locationgrey} />

                                      <p class="card-text g1Market">
                                        {item?.stores?.location?.area},{' '}
                                        {item?.stores?.location?.city}
                                      </p>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                      <img
                                        src={AllStoreCardArrow}
                                        style={{
                                          width: '100%',
                                          marginTop: '0',
                                          display: 'flex'
                                        }}
                                        alt="..."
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
                    <div className="opacity3"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5"></div>
      <Drawer anchor={'K'} open={state['K']} onClose={toggleDrawer('K', false)}></Drawer>
    </>
  );
};
export default Sliderlocation;
