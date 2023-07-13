import React, { useState, useEffect } from 'react';
import Navbar from '../components/CommonComponents/Navbars';
import Vector from '../assets/Vectorarrow.svg';
import StoreDetailCarousel from '../components/StoreDetails/StoreDetailCarousel';
import StoreSlider from '../components/AddDetails/RelatedStoreSlider';
import API from '../api';
import { useHistory } from 'react-router-dom';

const Search_All = () => {
  const [sales, setSales] = useState([]);
  const [brands, setBrands] = useState([]);
  const history = useHistory();

  const search = localStorage.getItem('search');
  useEffect(() => {
    if (localStorage.getItem('search')) {
      API('post', `/users/search`, { keyword: search })
        .then(res => {
          console.log('resss', res);
          if (res?.data?.ads?.length > 0 || res?.data?.brands?.length > 0) {
            setSales(res?.data?.ads);
            setBrands(res?.data?.brands);
          } else {
            history.push('/search-404');
          }
        })
        .catch(err => console.log('errrr', err));
    }
  }, [localStorage.getItem('search')]);

  const handleSales = async () => {
    history.push('/sales');
  };
  const handleStores = async () => {
    history.push('/stores');
  };
  return (
    <>
      <Navbar />
      <div style={{ paddingLeft: '9%' }}>
        <div style={{ padding: '6% 3% 17px 1.5%' }} className="headingSales">
          <p className="sales">Sales</p>
          <div className="seeAllVector" onClick={handleSales} style={{ cursor: 'pointer' }}>
            <p className="seeAll">See All</p>
            <img className="arrow" src={Vector} />
          </div>
        </div>
        {sales.length ? (
          <>
            <StoreDetailCarousel data={[{ data: sales }]} superLargeDesktopitems={5} />
          </>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                fontWeight: '600',
                fontSize: '20px'
              }}>
              <p>No data found</p>
            </div>
          </>
        )}

        <div style={{ padding: '2% 3% 0 1.5%' }} className="headingSales">
          <p className="sales">Stores</p>
          <div className="seeAllVector " onClick={handleStores}>
            <p className="seeAll ">See All</p>
            <img className="arrow" src={Vector} />
          </div>
        </div>
        {brands.length ? (
          <>
            <div className="searchAllSlider">
              <StoreSlider data={brands} />
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                fontWeight: '600',
                fontSize: '20px'
              }}>
              <p>No data found</p>
            </div>
          </>
        )}
      </div>
    </>
  );
};
export default Search_All;
