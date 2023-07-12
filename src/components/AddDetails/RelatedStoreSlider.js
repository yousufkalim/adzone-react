import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import Storeimg1 from '../../assets/cardstoreimg1.svg';
import hearticon from '../../assets/Hearticon.svg';
import band4 from '../../assets/bondstreet.svg';
import pinkarrow from '../../assets/pinkarrow.svg';
import locationgrey from '../../assets/locationgrey.svg';

import { mediaUrl } from '../../config';
import { useHistory } from 'react-router-dom';

const Sliderlocation = props => {
  const [state, setState] = React.useState({});

  const toggleDrawer = (anchor, open) => event => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const history = useHistory();
  const Navigate = _id => {
    history.push(`/storedetail/${_id}`);
  };

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 2560, min: 1024 },
      items: 3.3
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: 2
    },
    tablet: {
      breakpoint: { max: 700, min: 0 },
      items: 1
    }
  };
  return (
    <>
      <div className="container-fluid  mt-5 store_setting_850">
        <div className="row">
          <div className="col col_search_store">
            <p className="you_May ">{props.heading}</p>
          </div>
        </div>
      </div>
      <div>
        <div className="Loaction_Slider_Main_Div">
          {props?.data?.length > 0 && (
            <Carousel
              partialVisible={false}
              responsive={responsive}
              infinite={true}
              arrows={true}
              renderArrowNext={true}
              // autoPlay={true}
              className="py-3   Store_Carousel">
              {props.data.map((obj, index) => (
                <div className="container Store_Slider_one border-danger">
                  <div className=" StoreCard_Card " onClick={() => Navigate(obj._id)}>
                    <div style={{ position: 'relative' }}>
                      <div
                        style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          background:
                            ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
                        }}></div>

                      <img src={hearticon} class="cardHeartStore" alt="..." />
                      <img src={obj.tag} class="trending_Card_Tag" />

                      <img
                        // src={Storeimg1}
                        src={obj?.picture ? mediaUrl + obj?.picture : Storeimg1}
                        class="card-img-top"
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
                      <div className="d-flex  relatedStoreSearch">
                        <img
                          className="relatedStoreSearch_img"
                          // src={band4}
                          src={obj?.picture ? mediaUrl + obj?.picture : band4}
                          style={{ width: '90%' }}
                          alt="..."
                        />
                      </div>
                      <div style={{ width: '85%', textAlign: 'left' }}>
                        <h5 className="band_Name">{obj.name}</h5>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <img style={{ marginTop: '-2%' }} src={locationgrey} />
                          <p class="card-text g1Market">
                            {obj?.stores[0]?.location?.area} {obj.stores[0]?.location?.city}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between">
                        <img src={pinkarrow} style={{ width: '100%', marginTop: '0' }} alt="..." />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          )}

          <div className="opacity3"></div>
        </div>
      </div>

      <div className="mt-5"></div>
      <Drawer anchor={'K'} open={state['K']} onClose={toggleDrawer('K', false)}></Drawer>
    </>
  );
};
export default Sliderlocation;
