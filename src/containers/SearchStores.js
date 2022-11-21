import React, { useState, useEffect } from 'react';

import Appbar from '../components/Common/Navbars';
import SearchStoresHeader from '../components/Search/SearchStoresHeader';
import Popular_Store_Cards from '../components/Common/Popular_Store/Popular_Store_Cards';
// import { Search_Store_Header_Data } from '../components/Common/Popular_Store/Popular_Store_Cards_Data';
import API from '../api';

const SearchAds = () => {
  const [searchData, setSearchData] = useState([]);
  useEffect(() => {
    if (localStorage.getItem('search')) {
      const search = localStorage.getItem('search');
      API('post', `/users/search`, { keyword: search }).then(res => {
        setSearchData(res?.data.brands);
        // updateStore({ searchData: res });
        // history.push('/searchads');
        // setAllCategories(res.data);
      });
    }
  }, [localStorage.getItem('search')]);
  return (
    <div>
      <Appbar />
      <SearchStoresHeader />
      <div className="cardsPaddingCss">
        <Popular_Store_Cards data={searchData} />
      </div>
    </div>
  );
};

export default SearchAds;
