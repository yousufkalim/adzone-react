import React from "react";
import Appbar from "../components/Common/Navbars";
import SearchAdsHeader from "../components/Search/SearchAdsHeader";
import Popular_Sales_Cards from "../components/Common/Popular_Sales/Popular_Sales_Cards";
import { Search_Ads_Header_Data } from "../components/Common/Popular_Sales/Popular_Sales_Cards_Data";

const SearchAds = () => {
  return (
    <div>
      <Appbar />
      <SearchAdsHeader />
      <div className="cardsPaddingCssz">
        <Popular_Sales_Cards data={Search_Ads_Header_Data} />
      </div>
    </div>
  );
};

export default SearchAds;
