import React, { useState } from 'react';
import StoreDetailCover from '../../assets/images/storedetailcover.svg';
function StoreDetailHeader() {
  return (
    <>
      <img
        src={StoreDetailCover}
        style={{ objectFit: 'cover', width: '100%' }}
        className="store_image"></img>
    </>
  );
}

export default StoreDetailHeader;
