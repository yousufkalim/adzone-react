import React, { useEffect, useState } from 'react';
import Perbar from './add_Details_Data';
import Tag from '../../assets/Tag.svg';
import moment from 'moment';
import { mediaUrl } from '../../config';
import API from '../../api';

function TrendingUpToOff(props) {
  const [distance, setDistance] = useState('');
  console.log('getOneStore distance', distance);
  const roundedDistance = Math.round(distance * 2) / 2;
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(postion => {
      if (props?.addDetail?.brand?._id) {
        newLocation(postion.coords.latitude, postion.coords.longitude);
      }
    });
  }, [props?.addDetail?.brand]);

  const newLocation = (lat, long) => {
    const _id = props?.addDetail?.brand?._id;
    console.log('Store api');

    API('get', `/stores/getOneStore?lat=${lat}&lng=${long}&brand=${_id}`)
      .then(res => {
        console.log('getOneStore res', res);
        setDistance(res?.data?.resp?.distance);
      })
      .catch(err => {
        console.log('getOneStore Error', err);
      });
  };

  const handleDistance = item => {
    console.log('brand id is', item?.brand?._id);
    newLocation(item?.brand?._id);
  };

  return (
    <>
      <div className="container-fluid mt-3 add_Details_page">
        <div className="row add_Details_row">
          <div className="col-lx-5 col-lg-5 col-md-12 col-sm-12 col-12 removePadding">
            <div className="Banner_Main_Image ">
              <img
                className="img-fluid w-100 h-100 banner_Image"
                src={mediaUrl + props?.addDetail?.picture}
              />
              <img src={Perbar[1].tag} className="img-fluid tag_Img " alt="..." />
            </div>
          </div>
          <div
            style={{ paddingLeft: '2%' }}
            className="col-lx-6 col-lg-7 col-md-12 col-sm-12 col-12">
            <div className="blk_friday">
              <img src={Tag}></img>
              <p className="blk_friday_p" style={{ margin: '0', fontWeight: '600' }}>
                {props?.addDetail?.sale_type?.name}
              </p>
            </div>
            <p className="upto_50">{props?.addDetail?.sale_description}</p>

            <div className="calender">
              <div className="calender">
                <img src={Perbar[1].summerIcon} className="img-fluid " alt="..." />
                <p className="Summer_Date2">{`${moment(
                  props?.addDetail?.sale_date?.start_date
                ).format('DD')}- ${moment(props?.addDetail?.sale_date?.end_date).format(
                  'DD MMMM'
                )} `}</p>
              </div>
              <div className="calender">
                <img src={Perbar[1].Vectorfull} className="img-fluid vectorArroww " alt="..." />
                <p className="Summer_Date2">{roundedDistance} km away</p>
              </div>
            </div>
            <div className="upTo_off_logo_box  d-flex band">
              <div className="upto_off_logo  ">
                <img className="img-fluid" src={mediaUrl + props?.addDetail?.brand?.picture} />
              </div>
              <div className="Logo_bandName  -danger w-100">
                <p className="BandTitle ">{props?.addDetail?.brand?.name}</p>

                <div className="d-flex ">
                  <img src={Perbar[1].iconstri} alt="..." />

                  <div
                    style={{
                      textAlign: 'left'
                    }}>
                    <h5 className="clothingText">{props?.addDetail?.category?.name}</h5>
                  </div>
                </div>
              </div>
            </div>

            <p className="lorem_Text_in_Summer_sale">{props?.addDetail?.brand?.about}</p>
            <div className="d-flex justify-content-between PIA_box ">
              <div className="d-flex align-items-center">
                <img src={Perbar[1].Locationicons} className="img-fluid " alt="..." />
                {}
                <p className="Side_Menu_PIA_text">
                  {props?.addDetail?.brand?.stores[0]?.location?.area}{' '}
                  <p className="Lahore" style={{ fontWeight: '600' }}>
                    {' '}
                    {props?.addDetail?.brand?.stores[0]?.location?.city}
                  </p>
                </p>
              </div>
              <img
                src={Perbar[1]?.VEctorarrow}
                className="img-fluid vectorAR vector_hide "
                alt="..."
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrendingUpToOff;
