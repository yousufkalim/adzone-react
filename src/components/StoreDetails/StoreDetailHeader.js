import React from 'react';
import { mediaUrl } from '../../config';

function StoreDetailHeader(props) {
  return (
    <>
      <img
        src={mediaUrl + props?.brandById?.brand?.stores[0]?.picture}
        style={{ objectFit: 'cover', width: '100%' }}
        className="store_image"
      />
    </>
  );
}

export default StoreDetailHeader;
