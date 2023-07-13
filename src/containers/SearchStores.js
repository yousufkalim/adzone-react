import React, { useState, useEffect } from 'react';

import Appbar from '../components/CommonComponents/Navbars';
import SearchStoresHeader from '../components/Search/SearchStoresHeader';
import Popular_Store_Cards from '../components/CommonComponents/Popular_Store/Popular_Store_Cards';
import API from '../api';
import { useHistory } from 'react-router-dom';

const SearchAds = () => {
  const history = useHistory();

  const [searchData, setSearchData] = useState([]);
  useEffect(() => {
    if (localStorage.getItem('search')) {
      const search = localStorage.getItem('search');
      API('post', `/users/search`, { keyword: search }).then(res => {
        if (res?.data?.brands?.length > 0) {
          setSearchData(res?.data?.brands);
        } else {
          history.push('/search-404');
        }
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
