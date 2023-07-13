import React, { useState, useEffect } from 'react';
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import StoreDetailHeader from '../components/StoreDetails/StoreDetailHeader';
import StoreInformation from '../components/StoreDetails/StoreInformation';
import Map from '../components/StoreDetails/GoogleMap';
import { useParams } from 'react-router-dom';
import PopularStoreCards from '../components/CommonComponents/Popular_Store/Popular_Store_Cards';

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

  const getBrandById = async () => {
    await API('get', `/brands/${id}`).then(res => {
      setBrandById(res.data);
      setBrandId(res.data.brand._id);
      setCategoryId(res.data.brand.category);
    });
  };
  const getCategoryById = async () => {
    await API('get', `/categories/${categoryId?._id}`).then(res => {
      setCategoryName(res.data.category);
    });
  };
  const getGroupAddsBySaleType = async () => {
    await API('post', `/brands/groupAdsbySaleType`, { brand: brandId }).then(res => {
      setGroupAdds(res.data.ads);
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

      <Footer />
    </>
  );
}

export default StoreDetails;
