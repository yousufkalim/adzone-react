import React, { useState } from "react";
import AddetailsSideMenu from "../components/AddDetails/AddDetailsSideMenu";
import LoactionSlider from "../components/AddDetails/LoactionSlider";
import Perbar from "../components/AddDetails/Perbar";
import RelatedStoreSlider from "../components/AddDetails/RelatedStoreSlider";
import TrendingUpToOff from "../components/AddDetails/TrendingUpToOff";

import Appbar from "../components/common/Navbars";
import Footer from "../components/common/Footer";
import { Relatedstoredata } from "../components/AddDetails/RelatedStorData";


function Ad_details() {
  const [first, setfirst] = useState("");
  const [state, setState] = React.useState(false);

  const passData = (data) => {
    setfirst(data);
  };

  return (
    <>
      <Appbar />
      <Perbar />
      <TrendingUpToOff />
      <LoactionSlider passData={passData} setState={setState} />
      <RelatedStoreSlider passData={passData} setState={setState} data={Relatedstoredata} heading="Related Stores" />
      <AddetailsSideMenu setState={setState} state={state} />
      <Footer />
    </>
  );
}

export default Ad_details;
