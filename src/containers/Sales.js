import React, { useState, useEffect } from 'react';
import SalesPageHeader from '../components/Common/PageHeader';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
import StoreDetailCarousel from '../components/StoreDetails/StoreDetailCarousel';
import { SalesCardData } from '../components/AddDetails/LocationCardData';
import API from '../api';

export default function Sales() {
  useEffect(() => {
    getAddsBySaleTyoe();
  }, []);

  const [addBySaleType, setAddBySaleType] = useState();

  const getAddsBySaleTyoe = async () => {
    await API('post', `/ads/groupbySaleType`).then((res) => {
      console.log('res+++', res);
      setAddBySaleType(res.data.ads);
      // setBrandsByCategoryId(res.data.brands);
    });
  };
  return (
    <>
      <Appbar />
      <SalesPageHeader
        heading='Sales'
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
      />
      <div style={{ paddingBottom: '10%', paddingLeft: '10%' }} className='salesMainDiv'>
        <StoreDetailCarousel data={addBySaleType} desktopitems={3} superLargeDesktopitems={5} heading />
      </div>
      <Footer />
    </>
  );
}
