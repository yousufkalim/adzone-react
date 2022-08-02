import React, { useState } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import StoreLogo from '../../assets/images/storelogo.svg';
import ClothingIcon from '../../assets/images/ClothingIcon.svg';
import CalendarIcon from '../../assets/images/CalendarIcon.svg';
import StoreIcon from '../../assets/images/StoreIcon.svg';
import FlagIcon from '../../assets/images/FlagIcon.svg';
import StoreDetailCarousel from '../../components/StoreDetails/StoreDetailCarousel';
import { Locationcard } from '../AddDetails/LocationCardData';

function StoreInformation() {
  const data = [
    {
      icon: CalendarIcon,
      amount: '15-20',
      saleType: 'Sale Annual',
    },
    {
      icon: StoreIcon,
      amount: '50+',
      saleType: 'Stores',
    },
    {
      icon: FlagIcon,
      amount: '2008',
      saleType: 'Founded',
    },
  ];
  const [first, setfirst] = useState('');
  const [state, setState] = React.useState(false);

  const passData = (data) => {
    setfirst(data);
  };
  return (
    <>
      <Grid container spacing={0}>
        <Grid xs={12} sm={12} md={1}></Grid>
        <Grid xs={12} sm={12} md={3} className='storeInformationLeftGrid'>
          <div className='storeLogo'>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img src={StoreLogo} className='storeDetailLogo' />
            </div>
            <p className='storeTitle'>J. Junaid Jamshaid</p>
            <div className='storeData' style={{ paddingLeft: '4%' }}>
              <img src={ClothingIcon} />
              <p className='storeDomain'>Clothing</p>
            </div>
          </div>
          <div className='storeInformationDiv'>
            <div style={{ paddingTop: '' }}>
              {data.map((item) => (
                <>
                  <div className='storeData' style={{ marginBottom: '2%' }}>
                    <img src={item.icon} style={{ width: '7%' }} />
                    <p className='saleData'>{item.amount}</p>
                    <p className='saleType'>{item.saleType}</p>
                  </div>
                </>
              ))}
            </div>
            <div className='aboutUsSection'>
              <Typography className='storeAboutUs'>About us</Typography>
              <p className='AboutUsDetails'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident,Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit
                esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              </p>
            </div>
          </div>
        </Grid>
        <Grid xs={12} sm={12} md={8}>
          {console.log('------>DATA', Locationcard)}
          <p className='saleHeading'>Summer Sale</p>
          <StoreDetailCarousel data={Locationcard} />
          <p className='saleHeading'>Annual Summer Sale</p>
          <StoreDetailCarousel data={Locationcard} />
          <p className='saleHeading'>Winter sale</p>
          <StoreDetailCarousel data={Locationcard} />
        </Grid>
      </Grid>
    </>
  );
}

export default StoreInformation;
