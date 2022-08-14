// Init
import React from 'react';
import { useEffect } from 'react';

// Importing Components
import Header from '../components/Home/Header';
import Navbars from '../components/Common/Navbars';
import Carts from '../components/Home/Carts';
import PopularSales from '../components/Home/PopularSales';
import PopularStore from '../components/Home/PopularStore';
import Footer from '../components/Common/Footer';
import ChooseInterest from './choose_Interest';
import API from '../api';

// Home Component
export default function Home() {
  const [open, setOpen] = React.useState(false);
  const [allBrands, setAllBrands] = React.useState([]);
  const [getTrendingAds, setGetTrendingAds] = React.useState();
  const [allCategories, setAllCategories] = React.useState();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    setOpen(true);
    getALlBrands();
    getAllTrendingAdds();
    getAllCategories();
  }, []);

  const getALlBrands = async () => {
    API('get', `/brands`).then((res) => {
      setAllBrands(res?.data.brands);
    });
  };
  const getAllTrendingAdds = async () => {
    API('get', `/ads/getTrendingAds`).then((res) => {
      setGetTrendingAds(res.data);
    });
  };
  const getAllCategories = async () => {
    API('get', `/categories`).then((res) => {
      setAllCategories(res.data);
    });
  };
  // const getAllStores = async () => {
  //   await API('get', `/stores`).then((res) => {
  //     setGetTrendingAds(res.data);
  //   });
  // };

  return (
    <>
      <div>
        <Navbars />
        <Header allBrands={allBrands} allCategories={allCategories} />
        <Carts />
        <PopularSales getTrendingAds={getTrendingAds} />
        <PopularStore allBrands={allBrands} />
        <Footer footerAdd />
      </div>
      {user && (
        <div>
          <ChooseInterest open={open} setOpen={setOpen} />
        </div>
      )}
    </>
  );
}
