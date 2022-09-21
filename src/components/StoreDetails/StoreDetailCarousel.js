import React, { useEffect, useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import SaleImg1 from '../../assets/images/salesimg1.svg';
import hearticon from '../../assets/Hearticon.svg';
import Vectorlocation from '../../assets/Vectorlocation.svg';
import FillHeart from '../../assets/Popular_Store_Cards_Data/fillHeartIcon.svg';
import API from '../../api';

import moment from 'moment';
import { useHistory } from 'react-router-dom';

const StoreDetailCarousel = (props) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 2560, min: 1024 },
      items: props.superLargeDesktopitems ? props.superLargeDesktopitems : 3.5,
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: props.desktopitems ? props.desktopitems : 3,
    },
    tablet: {
      breakpoint: { max: 700, min: 500 },
      items: props.tabletitems ? props.tabletitems : 2,
    },
    mobile: {
      breakpoint: { max: 500, min: 0 },
      items: props.mobileitems ? props.mobileitems : 1,
    },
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
  const history = useHistory();
  const Navigtae = (_id) => {
    history.push(`/adddetails/${_id}`);
  };

  return (
    <>
      <div className='Loaction_Slider_Main_Div'>
        {props.data?.length > 0 && (
          <>
            {props.data?.map((obj, index) => {
              return (
                <>
                  {props.heading && <p className='saleHeading'>{obj._id}</p>}
                  <Carousel
                    responsive={responsive}
                    infinite={true}
                    arrows={true}
                    renderArrowNext={true}
                    autoPlay={true}
                    className='py-3'
                  >
                    {obj?.data?.map((data) => {
                      return (
                        <div className='container' style={{ width: '100%' }}>
                          <div className='storeCard' style={{ marginLeft: '5%' }}>
                            <div className='Loaction_slider_Image_Box'>
                              <div
                                style={{
                                  position: 'absolute',
                                  width: '100%',
                                  height: '100%',
                                  background: ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)',
                                }}
                              ></div>

                              <img
                                src={user?.favourites?.ads?.includes(data._id) ? FillHeart : hearticon}
                                class='card_Heart '
                                alt='...'
                                onClick={() =>
                                  user?.favourites?.ads?.includes(data._id)
                                    ? removeFromFavorite(data._id)
                                    : addToFavorite(data._id)
                                }
                              />
                              <img src={obj?.tag} class='trending_Card_Tags ' />

                              <img src={SaleImg1} class='card-img-top card_Image ' alt='...' />

                              <div className='Loaction_slider_Image_Text'>
                                <p className='card-text UptoText_White   '>{data?.sale_description}</p>
                                <p className='card-text Card_Date '>
                                  {moment(data?.sale_date?.start_date).format('DD MMMM')} {'- '}
                                  {moment(data?.sale_date?.end_date).format('DD MMMM')}
                                </p>
                              </div>
                            </div>

                            <div className='card-body j ' onClick={() => Navigtae(data._id)}>
                              <p className='card-text JunaidJamshaid_Card_Text '>{data?.name}</p>
                              <div className='d-flex PIA_Card '>
                                <img src={Vectorlocation} alt='...' />

                                <p className='card-text Pia_Text_with_JunaidJamshaid_Card_Text'>
                                  {data?.brand?.stores[0]?.location?.area} {data?.brand?.stores[0]?.location?.city}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </Carousel>
                </>
              );
            })}
          </>
        )}
        <div className='opacity2'></div>
      </div>
    </>
  );
};
export default StoreDetailCarousel;
