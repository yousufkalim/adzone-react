import React from 'react';
import Perbar from './add_Details_Data';
import Tag from '../../assets/Tag.svg';
import moment from 'moment';

function TrendingUpToOff(props) {
  return (
    <>
      <div className="container-fluid mt-3  ">
        <div className="row ">
          <div className="col-1 "></div>

          {/* ---------TRENDING PICTURE AND TAG--------------- */}
          <div className="col-lx-5 col-lg-5 col-md-12 col-sm-12 col-12  ">
            <div className="Banner_Main_Image ">
              <img
                src={Perbar[1].trendingimg}
                className="img-fluid w-100 h-100 banner_Image"
                alt="..."
              />
              <img src={Perbar[1].tag} className="img-fluid tag_Img " alt="..." />
            </div>
          </div>
          {/* ------------------------------------------------------- */}

          {/* ---------------SUMMER SALES AND DETAILS---------------- */}
          <div className="col-lx-6 col-lg-6 col-md-12 col-sm-12 col-12   ">
            {/* <img src={Perbar[1].summer} className='img-fluid mb-4 summer_tag_Sale ' alt='...' /> */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(230, 9, 101, 0.1)',
                borderRadius: '10px',
                width: '25%',
                color: '#E60965',
                padding: '1% 1% 1% 2%',
                fontSize: '18px'
              }}>
              <img src={Tag}></img>
              <p style={{ margin: '0', marginLeft: '7%', fontWeight: '600' }}>
                {props?.addDetail?.sale_type?.name}
              </p>
            </div>

            <p className="upto_50">{props?.addDetail?.sale_description}</p>
            {/* ---------------------------------------------------- */}
            <div className="calender">
              <div className="calender">
                <img src={Perbar[1].summerIcon} className="img-fluid " alt="..." />
                <p className="summer_Date">{`${moment(props?.addDetail?.sale_date?.end_date).format(
                  'DD-MMMM'
                )} ${moment(props?.addDetail?.sale_date?.start_date).format('DD-MMMM')} `}</p>
              </div>
              <div className="calender">
                <img src={Perbar[1].Vectorfull} className="img-fluid vectorArroww " alt="..." />
                <p className="summer_Date">{Perbar[1].two_km}</p>
              </div>
            </div>
            {/* ----------------------------------------------------- */}
            <div className="upTo_off_logo_box  d-flex band">
              <div className="upto_off_logo  ">
                <img src={Perbar[1].Jj} className="img-fluid  " alt="..." />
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
              <div className="d-flex">
                <img src={Perbar[1].Locationicons} className="img-fluid " alt="..." />
                {}
                <p className="PIA_Text">
                  {props?.addDetail?.brand?.stores[0].location.area}{' '}
                  <p style={{ fontWeight: '600' }}>
                    {' '}
                    {props?.addDetail?.brand?.stores[0].location.city}
                  </p>
                </p>
              </div>
              <img
                src={Perbar[1].VEctorarrow}
                className="img-fluid vector_Arrow_pink  "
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
