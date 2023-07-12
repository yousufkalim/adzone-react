/* eslint-disable jsx-a11y/alt-text */
import React from 'react';
import picture from '../../assets/chooseInterest/Picture.svg';

import { mediaUrl } from '../../config';

function StoreDetailHeader(props) {
  return (
    <>
      <img
        // src={mediaUrl + props?.brandById?.brand?.stores[0]?.picture}
        src={
          props?.brandById?.brand?.stores?.picture
            ? props?.brandById?.brand?.stores?.picture
            : picture
        }
        style={{ objectFit: 'cover', width: '100%' }}
        className="store_image"
      />
    </>
  );
}

export default StoreDetailHeader;
