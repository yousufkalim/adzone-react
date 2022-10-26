// Init
import React from 'react';
import { Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

//Importing Pictures
import bgImg from '../../assets/headerImages/bgImg.svg';
import { mediaUrl } from '../../config';
import bgImgSecond from '../../assets/headerImages/bgImgSecond.svg';
import bgGirl from '../../assets/headerImages/bgGirl.svg';
import bgImgMultipleGirls from '../../assets/headerImages/bgImgMultipleGirls.svg';
import cafe from '../../assets/headerImages/cafe.svg';
import electronics from '../../assets/headerImages/electronics.svg';
import football from '../../assets/headerImages/football.svg';
import game from '../../assets/headerImages/game.svg';
import hotels from '../../assets/headerImages/hotels.svg';
import menclothes from '../../assets/headerImages/menclothes.svg';
import womenclothes from '../../assets/headerImages/womenclothes.svg';
import phone from '../../assets/headerImages/phone.svg';
import restaurants from '../../assets/headerImages/restaurants.svg';
import saloon from '../../assets/headerImages/saloon.svg';

//Importing Slider from Slider.js
import Slider from './Slider';

// Component
function Header(props) {
  return (
    <div>
      <div className="header_Main">
        <div className="first_Background">
          <div className="header_Sub_Div">
            <div className="girl_Image_Div">
              <img className="girl_Image" src={bgGirl} />
            </div>
            <div className="background_Text">
              <h4>END OF SEASON</h4>
              <h1>
                SALE <br /> 50% OFF
              </h1>
            </div>
          </div>
        </div>
        <div className="multiple_Girl_Div">
          <img className="multiple_Girl" src={bgImgMultipleGirls} />
        </div>
        <div className="second_Background"></div>
        <Container>
          <Nav className="header_Nav flex-column">
            <ul>
              <div className="list_Items">
                {props?.allCategories?.categories?.map(item => {
                  return (
                    <Link to="/">
                      <li>
                        {' '}
                        {console.log('mediaUrl + item?.photo', mediaUrl + item?.photo)}
                        <img className="cat_img" src={mediaUrl + item?.photo} /> &nbsp; {item.name}
                      </li>
                    </Link>
                  );
                })}
                {/* <Link to='/'>
                  <li>
                    {' '}
                    <img src={menclothes} /> &nbsp; Men Clothes
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={football} /> &nbsp; Sports
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={cafe} /> &nbsp; Cafe
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={restaurants} /> &nbsp; Restaurants
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={hotels} /> &nbsp; Hotel & Resorts
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={phone} /> &nbsp; Mobiles & Laptops
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={game} /> &nbsp; Women Clothes
                  </li>
                </Link>
                <Link to='/'>
                  <li>
                    {' '}
                    <img src={electronics} /> &nbsp; Electronics
                  </li>
                </Link> */}
                {/* <Link to='/'>
                  <li>
                    {' '}
                    <img src={saloon} /> &nbsp; Saloon & Spa
                  </li>
                </Link> */}
              </div>
            </ul>
          </Nav>
        </Container>
      </div>
      <div className="header_Slider">
        <Slider allBrands={props.allBrands} />
      </div>
    </div>
  );
}
export default Header;
