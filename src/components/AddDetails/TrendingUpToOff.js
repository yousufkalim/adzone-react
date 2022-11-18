import React from 'react';
import Perbar from './add_Details_Data';
import Tag from '../../assets/Tag.svg';
import moment from 'moment';
import { mediaUrl } from '../../config';

function TrendingUpToOff(props) {
  return (
    <>
      <div className="container-fluid mt-3 add_Details_page">
        <div className="row add_Details_row">
          {/* <div className="col-1 "></div> */}
          {/* ---------TRENDING PICTURE AND TAG--------------- */}
          <div className="col-lx-5 col-lg-5 col-md-12 col-sm-12 col-12 removePadding">
            <div className="Banner_Main_Image ">
              {/* <img
                src={Perbar[1].trendingimg}
                className="img-fluid w-100 h-100 banner_Image"
                alt="..."
              /> */}
              <img
                className="img-fluid w-100 h-100 banner_Image"
                src={mediaUrl + props?.addDetail?.picture}
              />
              <img src={Perbar[1].tag} className="img-fluid tag_Img " alt="..." />
            </div>
          </div>
          {/* ------------------------------------------------------- */}

          {/* ---------------SUMMER SALES AND DETAILS---------------- */}
          <div
            style={{ paddingLeft: '2%' }}
            className="col-lx-6 col-lg-7 col-md-12 col-sm-12 col-12">
            {/* <img src={Perbar[1].summer} className='img-fluid mb-4 summer_tag_Sale ' alt='...' /> */}
            <div className="blk_friday">
              <img src={Tag}></img>
              <p className="blk_friday_p" style={{ margin: '0', fontWeight: '600' }}>
                {props?.addDetail?.sale_type?.name}
              </p>
            </div>
            <p className="upto_50">{props?.addDetail?.sale_description}</p>

            {/* ---------------------------------------------------- */}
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
                <p className="Summer_Date2">{Perbar[1].two_km}</p>
              </div>
            </div>
            {/* ----------------------------------------------------- */}
            <div className="upTo_off_logo_box  d-flex band">
              <div className="upto_off_logo  ">
                {/* <img src={Perbar[1].Jj} className="img-fluid  " alt="..." /> */}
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
                  {props?.addDetail?.brand?.stores[0].location.area}{' '}
                  <p className="Lahore" style={{ fontWeight: '600' }}>
                    {' '}
                    {props?.addDetail?.brand?.stores[0].location.city}
                  </p>
                </p>
              </div>
              <img src={Perbar[1].VEctorarrow} className="img-fluid vectorAR  " alt="..." />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrendingUpToOff;
