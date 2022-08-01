import React from "react";
import Appbar from "../components/Common/Navbars";
import SearchStoresHeader from "../components/Search/SearchStoresHeader";
import Popular_Store_Cards from "../components/Common/Popular_store/Popular_Store_Cards";
import { Search_Store_Header_Data } from "../components/Common/Popular_store/Popular_Store_Cards_Data";

const SearchAds = () => {
  return (
    <div>
      <Appbar />
      <SearchStoresHeader />
      <div className="cardsPaddingCss">
        <Popular_Store_Cards data={Search_Store_Header_Data} />
      </div>
    </div>
  );
};

export default SearchAds;
