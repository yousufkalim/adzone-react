import React, { useState, useEffect } from 'react';
import Appbar from '../components/Common/Navbars';
import SearchAdsHeader from '../components/Search/SearchAdsHeader';
import Popular_Sales_Cards from '../components/Common/Popular_Sales/Popular_Sales_Cards';
import { Search_Ads_Header_Data } from '../components/Common/Popular_Sales/Popular_Sales_Cards_Data';
import API from '../api';

const SearchAds = () => {
  const [searchData, setSearchData] = useState([]);
  useEffect(() => {
    if (localStorage.getItem('search')) {
      const search = localStorage.getItem('search');
      API('post', `/users/search`, { keyword: search }).then((res) => {
        console.log('resss', res.data.ads);
        setSearchData(res?.data);
        // updateStore({ searchData: res });
        // history.push('/searchads');
        // setAllCategories(res.data);
      });
    }
  }, [localStorage.getItem('search')]);
  return (
    <div>
      <Appbar />
      <SearchAdsHeader />
      {searchData ? (
        <div className='cardsPaddingCssz'>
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
