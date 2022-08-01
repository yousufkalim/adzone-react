import React, { useState } from "react";
import Appbar from "../components/Common/Navbars";
import Footer from "../components/Common/Footer";
import StoreDetailHeader from "../components/StoreDetails/StoreDetailHeader";
import StoreInformation from "../components/StoreDetails/StoreInformation";
import Map from "../components/StoreDetails/GoogleMap";
import RelatedStoreSlider from "../components/AddDetails/RelatedStoreSlider";
import { Relatedstoredata } from "../components/AddDetails/RelatedStorData";

function StoreDetails() {
  return (
    <>
      <Appbar />
      <StoreDetailHeader />
      <StoreInformation />
      <Map />
      <RelatedStoreSlider data={Relatedstoredata} heading="Related Stores" />

      <Footer />
    </>
  );
}

export default StoreDetails;
