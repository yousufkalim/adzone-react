import Navbar from '../components/CommonComponents/Navbars';
import React from 'react';
import cartoon from '../assets/images/404 Error.svg';

const Search_404 = () => {
  return (
    <>
      <Navbar />
      <div className="errorToon ">
        <img className=" cartoon" src={cartoon} />
      </div>
      <p className="suggestions">Suggestions</p>
      <div className="allButtons">
        <button>Clothes</button>
        <button>Off-Season Sale</button>
        <button>Regular Sale</button>
        <button>Cafe</button>
        <button>Restaurents</button>
        <button>Grocery</button>
        <button>Online sales</button>
        <button>Hotel & Resorts</button>
        <button>Salon & Spa</button>
      </div>
    </>
  );
};
export default Search_404;
