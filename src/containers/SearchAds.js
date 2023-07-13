import React, { useState, useEffect } from 'react';
import Appbar from '../components/CommonComponents/Navbars';
import SearchAdsHeader from '../components/Search/SearchAdsHeader';
import Popular_Sales_Cards from '../components/CommonComponents/Popular_Sales/Popular_Sales_Cards';
import API from '../api';
import { useHistory } from 'react-router-dom';

const SearchAds = () => {
  const history = useHistory();

  const [searchData, setSearchData] = useState([]);
  useEffect(() => {
    if (localStorage.getItem('search')) {
      const search = localStorage.getItem('search');
      API('post', `/users/search`, { keyword: search }).then(res => {
        if (res?.data?.ads?.length > 0) {
          console.log('Res-------------', res);
          setSearchData(res?.data);
        } else {
          history.push('/search-404');
        }
      });
    }
  }, [localStorage.getItem('search')]);

  console.log('Searched data ', searchData);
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
