import React, { useEffect, useState } from 'react';
import StoresPageHeader from '../components/CommonComponents/PageHeader';
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import AllStoreCarousel from '../components/CommonComponents/AllStoreCarousel';
import API from '../api';

export default function Sales() {
  const [stores, setStores] = useState([]);
  useEffect(() => {
    getGroupByStores();
  }, []);
  const getGroupByStores = async () => {
    await API('get', `/brands/groupbyCategory`).then(res => {
      setStores(res.data.brands);
    });
  };

  return (
    <>
      <Appbar />
      <StoresPageHeader
        heading="Stores"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
      />
      <div style={{ paddingBottom: '10%' }}>
        <AllStoreCarousel data={stores} heading="Cloth’s stores" />
      </div>
      <Footer />
    </>
  );
}
