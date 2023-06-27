// Init
import React, { useEffect, useState } from 'react';
// Importing Components
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
import Favorite_Sale_Header from '../components/favorite_Sale/Favorite_Sale_Header';
import Popular_Sales_Cards from '../components/Common/Popular_Sales/Popular_Sales_Cards';
import API from '../api';
import { useHistory } from 'react-router-dom';

// Home Component
function Favorite_Sales(props) {
  const [favoriteSales, setFavoriteSales] = useState();
  const user = JSON.parse(localStorage.getItem('user'));
  useEffect(() => {
    getAllFavoriteAds();
  }, []);

  const getAllFavoriteAds = async () => {
    await API('get', `/users/getFavouriteAds/${user._id}`).then(res => {
      setFavoriteSales(res.data);
    });
  };

  const history = useHistory();
  const Navigate = _id => {
    history.push(`/adddetails/${_id}`);
    // window.location.reload();
  };
  return (
    <div>
      <Appbar />
      <Favorite_Sale_Header />
      <div className="cardsPaddingCss">
        <Popular_Sales_Cards getAddDetailById={Navigate} data={favoriteSales} />
      </div>
      <Footer />
    </div>
  );
}
export default Favorite_Sales;
