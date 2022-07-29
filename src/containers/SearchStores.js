import React from "react";
import Appbar from "../components/common/Navbars";
import SearchStoresHeader from "../components/Search/SearchStoresHeader";
import Popular_Store_Cards from "../components/common/Popular store/Popular_Store_Cards";
import { Search_Store_Header_Data } from "../components/common/Popular store/Popular_Store_Cards_Data";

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
