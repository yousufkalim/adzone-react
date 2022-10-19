// Init
import React, { useEffect, useState } from 'react';

// Importing Components
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
import Favorite_Store_Header from '../components/favorite_Store/Favorite_Store_Header';
import Popualar_Store_Cards from '../components/Common/Popular_Store/Popular_Store_Cards';
import { Favorite_Stores_Data } from '../components/Common/Popular_Store/Popular_Store_Cards_Data';
import API from '../api';

// Home Component
function Favorite_Stores() {
  const [favoriteStores, setFavoriteStores] = useState();
  const user = JSON.parse(localStorage.getItem('user'));
  useEffect(() => {
    getAllFavoriteStores();
  }, []);

  const getAllFavoriteStores = async () => {
    await API('get', `/users/getFavouriteBrands/${user._id}`).then(res => {
      setFavoriteStores(res.data.brands);
      console.log('getAllstores', res);
    });
  };

  return (
    <div>
      <Appbar />
      <Favorite_Store_Header />
      <div className="cardsPaddingCss" style={{ border: '1px solid red' }}>
        <Popualar_Store_Cards data={favoriteStores} />
      </div>
      <Footer />
    </div>
  );
}
export default Favorite_Stores;
