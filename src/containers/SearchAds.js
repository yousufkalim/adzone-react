import React, { useState, useEffect } from 'react';
import Appbar from '../components/Common/Navbars';
import SearchAdsHeader from '../components/Search/SearchAdsHeader';
import Popular_Sales_Cards from '../components/Common/Popular_Sales/Popular_Sales_Cards';
import API from '../api';
import { useHistory } from 'react-router-dom';

const SearchAds = () => {
  const history = useHistory();

  const [searchData, setSearchData] = useState([]);
  useEffect(() => {
    if (localStorage.getItem('search')) {
      const search = localStorage.getItem('search');
      API('post', `/users/search`, { keyword: search }).then(res => {
        if (res?.data?.length > 0) {
          setSearchData(res?.data);
        } else {
          history.push('/search-404');
        }
      });
    }
  }, [localStorage.getItem('search')]);
  return (
    <div>
      <Appbar />
      <SearchAdsHeader />
      {searchData ? (
        <div className="popular_search_card">
          <Popular_Sales_Cards data={searchData} />
        </div>
      ) : (
        <>
          <p>No data found</p>
        </>
      )}
    </div>
  );
};

export default SearchAds;
