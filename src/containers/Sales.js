import React, { useState, useEffect } from 'react';
import SalesPageHeader from '../components/CommonComponents/PageHeader';
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import StoreDetailCarousel from '../components/StoreDetails/StoreDetailCarousel';
import API from '../api';

export default function Sales() {
  useEffect(() => {
    getAddsBySaleTyoe();
  }, []);

  const [addBySaleType, setAddBySaleType] = useState();

  const getAddsBySaleTyoe = async () => {
    await API('post', `/ads/groupbySaleType`).then(res => {
      setAddBySaleType(res.data.ads);
    });
  };
  return (
    <>
      <Appbar />
      <SalesPageHeader
        heading="Sales"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
      />
      <div style={{ paddingBottom: '15%' }} className="salesMainDiv">
        <StoreDetailCarousel
          data={addBySaleType}
          desktopitems={3}
          superLargeDesktopitems={5}
          heading
        />
      </div>
      <Footer />
    </>
  );
}
