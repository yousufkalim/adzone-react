import React, { useState } from "react";
import AddetailsSideMenu from "../components/AddDetails/AddDetailsSideMenu";
import LoactionSlider from "../components/AddDetails/LoactionSlider";
import Perbar from "../components/AddDetails/Perbar";
import RelatedStoreSlider from "../components/AddDetails/RelatedStoreSlider";
import TrendingUpToOff from "../components/AddDetails/TrendingUpToOff";

function Ad_details() {
  const [first, setfirst] = useState("");
  const [state, setState] = React.useState(false);

  const passData = (data) => {
    setfirst(data);
  };

  return (
    <>
      <Perbar />
      <TrendingUpToOff />
      <LoactionSlider passData={passData} setState={setState} />
      <RelatedStoreSlider passData={passData} setState={setState} />
      <AddetailsSideMenu setState={setState} state={state} />
    </>
  );
}

export default Ad_details;
