import React from 'react';
import SalesPageHeader from '../components/Common/PageHeader';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
import StoreDetailCarousel from '../components/StoreDetails/StoreDetailCarousel';
import { SalesCardData } from '../components/AddDetails/LocationCardData';

export default function Sales() {
  return (
    <>
      <Appbar />
      <SalesPageHeader
        heading='Sales'
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
      />
      <div style={{ paddingBottom: '10%', paddingLeft: '10%' }} className='salesMainDiv'>
        <p className='saleHeading'>Summer Sale</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Independance Sale</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Father’s Day Sale</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Eid Special Sale</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Winter sale</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Buy 1 Get 1 Free</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Up to 50% Off</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Up to 40% Off</p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Up to 60% 0ff </p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Mid Summer Sale </p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
        <p className='saleHeading'>Flat 35% Off </p>
        <StoreDetailCarousel data={SalesCardData} desktopitems={3} superLargeDesktopitems={5} />
      </div>
      <Footer />
    </>
  );
}
