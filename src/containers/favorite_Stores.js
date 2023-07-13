// Init
import React, { useEffect, useState } from 'react';
// Importing Components
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import Favorite_Store_Header from '../components/favorite_Store/Favorite_Store_Header';
import Popualar_Store_Cards from '../components/CommonComponents/Popular_Store/Popular_Store_Cards';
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
    });
  };

  return (
    <div>
      <Appbar />
      <Favorite_Store_Header />
      <div className="cardsPaddingCss storMargin">
        <Popualar_Store_Cards data={favoriteStores} />
      </div>
      <Footer />
    </div>
  );
}
export default Favorite_Stores;
