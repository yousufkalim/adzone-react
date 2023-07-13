import React, { useEffect } from 'react';
import LoactionSlider from '../components/AddDetails/LoactionSlider';
import Perbar from '../components/AddDetails/Perbar';
import TrendingUpToOff from '../components/AddDetails/TrendingUpToOff';

import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import { useParams } from 'react-router-dom';
import API from '../api';

function Ad_details(_id) {
  const params = useParams();
  const { id } = params;
  const [addDetail, setAddDetail] = React.useState();
  const [categoryId, setCategoryId] = React.useState();
  const [relatedAds, setRelatedAds] = React.useState();

  useEffect(() => {
    getAddDetailById();
  }, []);

  useEffect(() => {
    if (categoryId) getRelatedAdds();
  }, [categoryId]);

  const getAddDetailById = async () => {
    await API('get', `/ads/${id}`)
      .then(res => {
        setCategoryId(res?.data?.ad?.category?._id);
        setAddDetail(res?.data?.ad);
        console.log('----->', res?.data?.ad);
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
        <LoactionSlider data={relatedAds} />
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
