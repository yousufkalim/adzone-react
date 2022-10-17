import React, { useEffect, useState } from 'react';
import StoresPageHeader from '../components/Common/PageHeader';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
// import StoreSlider from '../components/AddDetails/RelatedStoreSlider';
// import { ClothStores } from '../components/AddDetails/RelatedStorData';
// import { Restaurants } from '../components/AddDetails/RelatedStorData';
// import { Sports } from '../components/AddDetails/RelatedStorData';
// import { Cafe } from '../components/AddDetails/RelatedStorData';
import AllStoreCarousel from '../components/Common/AllStoreCarousel';
import API from '../api';

export default function Sales() {
  const [stores, setStores] = useState([]);
  useEffect(() => {
    getGroupByStores();
  }, []);
  const getGroupByStores = async () => {
    await API('get', `/brands/groupbyCategory`).then(res => {
      console.log('getAllstores', res.data.brands);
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
        {/* <StoreSlider data={Restaurants} heading='Restaurants' />
        <StoreSlider data={Sports} heading='Sports' />
        <StoreSlider data={Cafe} heading='Cafe' />
        <StoreSlider data={Cafe} heading='Hotel & Resorts' /> */}
        {/* data={[{ data: sales }]} */}
      </div>
      <Footer />
    </>
  );
}
