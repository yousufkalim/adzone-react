import React, { useState } from 'react';
import { mediaUrl } from '../../config';
import StoreDetailCover from '../../assets/images/storedetailcover.svg';
function StoreDetailHeader(props) {
  // console.log('mmmmmmmmmm', props);
  return (
    <>
      {/* <img
        src={StoreDetailCover}
        style={{ objectFit: 'cover', width: '100%' }}
        className="store_image"></img> */}
      <img
        src={mediaUrl + props?.brandById?.brand?.stores[0]?.picture}
        style={{ objectFit: 'cover', width: '100%' }}
        className="store_image"
      />
    </>
  );
}

export default StoreDetailHeader;
