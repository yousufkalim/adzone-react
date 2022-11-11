import React, { useState, useEffect } from 'react';
import LoactionSlider from '../components/AddDetails/LoactionSlider';
import Perbar from '../components/AddDetails/Perbar';
// import RelatedStoreSlider from '../components/AddDetails/RelatedStoreSlider';
import TrendingUpToOff from '../components/AddDetails/TrendingUpToOff';

import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
// import { Relatedstoredata } from '../components/AddDetails/RelatedStorData';
import { useParams } from 'react-router-dom';
import API from '../api';

function Ad_details(_id) {
  const params = useParams();
  const { id } = params;
  const [first, setfirst] = useState('');
  const [state, setState] = React.useState(false);
  const [addDetail, setAddDetail] = React.useState();
  const [categoryId, setCategoryId] = React.useState();
  const [relatedAds, setRelatedAds] = React.useState();

  const passData = data => {
    setfirst(data);
  };

  useEffect(() => {
    getAddDetailById();
  }, []);

  useEffect(() => {
    if (categoryId) getRelatedAdds();
  }, [categoryId]);

  const getAddDetailById = async () => {
    console.log('params id', id);
    await API('get', `/ads/${id}`)
      .then(res => {
        setCategoryId(res?.data?.ad?.category?._id);
        setAddDetail(res.data.ad);
      })
      .catch(err => {
        console.log('shayed yaha error hu', err);
      });
  };
  const getRelatedAdds = async () => {
    await API('get', `/ads/relatedAds/${categoryId}`).then(res => {
      setRelatedAds(res.data.brands);
    });
  };
  return (
    <>
      <Appbar />
      <Perbar />
      <TrendingUpToOff addDetail={addDetail} />
      <div>
        <LoactionSlider data={relatedAds} setState={setState} />
      </div>
      {/* <RelatedStoreSlider
        passData={passData}
        setState={setState}
        data={Relatedstoredata}
        heading="Related Stores"
      /> */}
      <Footer />
    </>
  );
}

export default Ad_details;
