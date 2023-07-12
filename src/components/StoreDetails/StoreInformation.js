/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/alt-text */
import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ClothingIcon from '../../assets/images/ClothingIcon.svg';
import CalendarIcon from '../../assets/images/CalendarIcon.svg';
import StoreIcon from '../../assets/images/StoreIcon.svg';
import FlagIcon from '../../assets/images/FlagIcon.svg';
import picture from '../../assets/chooseInterest/Picture.svg';

import StoreDetailCarousel from '../../components/StoreDetails/StoreDetailCarousel';
import { mediaUrl } from '../../config';

function StoreInformation(props) {
  const [seeMore, setSeeMore] = React.useState(false);
  return (
    <>
      <div className="store_main_div">
        <Grid container spacing={0}>
          <Grid xs={12} sm={12} md={3} className="storeInformationLeftGrid">
            <div className="storeLogo">
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img
                  className="storeDetailLogo"
                  // src={mediaUrl + props?.brandById?.brand?.picture}
                  src={
                    props?.brandById?.brand?.picture
                      ? mediaUrl + props?.brandById?.brand?.picture
                      : picture
                  }
                />
              </div>
              <p className="storeTitle">{props.brandById?.brand?.name}</p>
              <div className="storeData" style={{ paddingLeft: '4%' }}>
                <img src={ClothingIcon} />
                <p className="storeDomain">{props.categoryName?.name}</p>
              </div>
            </div>
            <div className="storeInformationDiv">
              <div style={{ paddingTop: '' }}>
                <>
                  <div className="storeData" style={{ marginBottom: '2%' }}>
                    <img src={CalendarIcon} style={{ width: '7%' }} />
                    <p className="saleData">{props.brandById?.brand?.annual_sale}</p>
                    <p className="saleType">Sale Annual</p>
                  </div>
                  <div className="storeData" style={{ marginBottom: '2%' }}>
                    <img src={StoreIcon} style={{ width: '7%' }} />
                    <p className="saleData">{props.brandById?.brand?.stores.length}</p>
                    <p className="saleType">Stores</p>
                  </div>
                  <div className="storeData" style={{ marginBottom: '2%' }}>
                    <img src={FlagIcon} style={{ width: '7%' }} />
                    <p className="saleData">{props.brandById?.brand?.founded_on}</p>
                    <p className="saleType">Founded</p>
                  </div>
                </>
              </div>
              <div className="aboutUsSection">
                <Typography className="storeAboutUs">About us</Typography>
                <p className="AboutUsDetails">
                  {props.brandById?.brand?.about.length > 100 && !seeMore
                    ? props.brandById?.brand?.about?.substring(0, 200) + '...'
                    : props.brandById?.brand?.about}
                </p>
                <a onClick={() => setSeeMore(!seeMore)} className="seeMore_btn">
                  {!seeMore ? 'See More' : 'See Less'}
                </a>
              </div>
            </div>
          </Grid>
          <Grid xs={12} sm={12} md={9} lg={9} className="storeInformationRightGrid">
            <StoreDetailCarousel data={props.groupAdds} heading />
          </Grid>
        </Grid>
      </div>
    </>
  );
}

export default StoreInformation;
