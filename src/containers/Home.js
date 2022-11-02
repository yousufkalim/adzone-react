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
import AddetailsSideMenu from '../components/AddDetails/AddDetailsSideMenu';

import API from '../api';

// Home Component
export default function Home(props) {
  const [open, setOpen] = React.useState(false);
  const [allBrands, setAllBrands] = React.useState([]);
  const [getTrendingAds, setGetTrendingAds] = React.useState();
  const [state, setState] = React.useState(false);
  const [addDetail, setAddDetail] = React.useState();
  const [categoryId, setCategoryId] = React.useState();
  const [interestAdds, setInterestAdds] = React.useState();
  const [interestBrands, setInterestBrands] = React.useState([]);

  const [allCategories, setAllCategories] = React.useState();
  const [flag, setFlag] = React.useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    setOpen(true);
    getALlBrands();
    getAllTrendingAdds();
    getAllCategories();
    getAllStores();
    getFavoritesInterestsAds();
    getFavoritesInterestsBrands();
  }, []);

  useEffect(() => {
    setFlag(localStorage.getItem('flag'));
  }, [localStorage.getItem('flag')]);

  const getALlBrands = async () => {
    await API('get', `/brands`).then(res => {
      console.log('getALlBrandssssss', res);
      setAllBrands(res?.data.brands);
    });
  };
  const getAllTrendingAdds = async () => {
    await API('get', `/ads/getTrendingAds`).then(res => {
      console.log('getAllTrendingAdds', res);
      setGetTrendingAds(res.data);
    });
  };

  const getFavoritesInterestsAds = async () => {
    await API('post', `/users/FavouriteSale`, { user: user._id }).then(res => {
      setInterestAdds(res.data);
      console.log('interst', res);
    });
  };
  const getFavoritesInterestsBrands = async () => {
    await API('get', `/users/brandsforyou/${user._id}`).then(res => {
      console.log('getFavoritesInterestsBrands', res);
      setInterestBrands(res.data.brands);
    });
  };
  const getAllCategories = async () => {
    await API('get', `/categories`).then(res => {
      console.log('categoriesdsd', res);

      setAllCategories(res.data);
    });
  };

  const getAllStores = async () => {
    await API('get', `/stores`)
      .then(res => {
        // console.log('qwertyuisdfghj', res);

        setGetTrendingAds(res?.data);
      })
      .catch(err => {
        // console.log('qweruio', err);
      });
  };

  const getAddDetailById = async item => {
    await API('get', `/ads/${item._id}`).then(res => {
      setState(true);

      setCategoryId(res?.data?.ad?.category?._id);
      setAddDetail(res.data.ad);
    });
  };

  return (
    <>
      <div>
        <Navbars />
        <Header allBrands={allBrands} allCategories={allCategories} />
        <Carts />
        <PopularSales
          getTrendingAds={getTrendingAds}
          getAddDetailById={getAddDetailById}
          setState={setState}
          interestAdds={interestAdds}
        />
        <PopularStore allBrands={allBrands} interestBrands={interestBrands} />
        <Footer footerAdd />
        <AddetailsSideMenu
          setState={setState}
          state={state}
          addDetail={addDetail}
          categoryId={categoryId}
        />
      </div>
      {user && <div>{flag ? '' : <ChooseInterest open={open} setOpen={setOpen} />}</div>}
    </>
  );
}
