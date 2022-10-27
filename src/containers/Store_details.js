import React, { useState, useEffect } from 'react';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
import StoreDetailHeader from '../components/StoreDetails/StoreDetailHeader';
import StoreInformation from '../components/StoreDetails/StoreInformation';
import Map from '../components/StoreDetails/GoogleMap';
import RelatedStoreSlider from '../components/AddDetails/RelatedStoreSlider';
import { Relatedstoredata } from '../components/AddDetails/RelatedStorData';
import { useParams } from 'react-router-dom';
// import PopularStoreCards from '../../Common/Popular_store/Popular_Store_Cards';
import PopularStoreCards from '../components/Common/Popular_Store/Popular_Store_Cards';
// import { Popular_Store_Home_Data } from '../../components/Common/Popular_store/Popular_Store_Cards_Data';
import { Popular_Store_Home_Data } from '../components/Common/Popular_Store/Popular_Store_Cards_Data';

import API from '../api';

function StoreDetails(_id) {
  const params = useParams();
  const { id } = params;
  const [brandById, setBrandById] = useState();
  const [categoryId, setCategoryId] = useState();
  const [categoryName, setCategoryName] = useState();
  const [brandId, setBrandId] = useState();
  const [groupAdds, setGroupAdds] = useState();
  const [brandsByCategoryId, setBrandsByCategoryId] = useState([]);

  useEffect(() => {
    getBrandById();
  }, []);

  useEffect(() => {
    if (categoryId) {
      getCategoryById();
      getBrandsByCategoryId();
    }
  }, [categoryId]);

  useEffect(() => {
    if (brandId) getGroupAddsBySaleType();
  }, [brandId]);

  // const getALlBrands = async () => {
  //   await API('get', `/brands`).then((res) => {
  //     console.log('res.data.brands', res.data.brands);
  //     setAllBrands(res?.data);
  //   });
  // };

  const getBrandById = async () => {
    await API('put', `/brands/${id}`).then(res => {
      setBrandById(res.data);
      setBrandId(res.data.brand._id);
      setCategoryId(res.data.brand.category);
      console.log('qqqqqq', res);
    });
  };
  const getCategoryById = async () => {
    await API('get', `/categories/${categoryId}`).then(res => {
      setCategoryName(res.data.category);
    });
  };
  const getGroupAddsBySaleType = async () => {
    await API('post', `/brands/groupAdsbySaleType`, { brand: brandId }).then(res => {
      setGroupAdds(res.data.ads);
      // setCategoryName(res.data.category);
    });
  };
  const getBrandsByCategoryId = async () => {
    await API('post', `/brands/getBrandsByCategory`, { categories: [categoryId] }).then(res => {
      setBrandsByCategoryId(res.data.brands);
    });
  };
  return (
    <>
      <Appbar />
      <StoreDetailHeader brandById={brandById} categoryName={categoryName} groupAdds={groupAdds} />
      <StoreInformation brandById={brandById} categoryName={categoryName} groupAdds={groupAdds} />
      <Map />

      <p className="you_May">Related Stores</p>
      <PopularStoreCards data={brandsByCategoryId} />
      {/* <RelatedStoreSlider data={Relatedstoredata} heading="Related Stores" /> */}

      <Footer />
    </>
  );
}

export default StoreDetails;
