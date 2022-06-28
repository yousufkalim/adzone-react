// Init
import React from "react";
import { Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

//Importing Pictures
import bgImg from '../../assets/headerImages/bgImg.svg';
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
import Slider from "./Slider";

// Component
function Header() {
  return (
    <div>
      <div className="header_Main">
        <div className="bg_Img_Top">
          <img src={bgImg} />
        </div>
        <div className="bg_Girl">
          <img src={bgGirl} />
          <span className="bg_Tittle">END OF SEASON</span>
          <span className="bg_Description">SALE</span>
          <span className="bg_Description2">50% OFF</span>
          <img className="bgImgMultipleGirls" src={bgImgMultipleGirls} />
        </div>

        <div className="bgImgSecond">
          <img src={bgImgSecond} />
        </div>
        <Container>

          <Nav className="header_Nav flex-column">

            <ul>
              <div className="list_Items">
                <Link to="/">
                  <li> <img src={womenclothes} /> &nbsp; Women Clothes</li>
                </Link>
                <Link to="/">
                  <li> <img src={menclothes} />  &nbsp; Men Clothes</li>
                </Link>
                <Link to="/">
                  <li> <img src={football} /> &nbsp; Sports</li>
                </Link>
                <Link to="/">
                  <li> <img src={cafe} /> &nbsp; Cafe</li>
                </Link>
                <Link to="/">
                  <li> <img src={restaurants} /> &nbsp; Restaurants</li>
                </Link>
                <Link to="/">
                  <li> <img src={hotels} /> &nbsp; Hotel & Resorts</li>
                </Link>
                <Link to="/">
                  <li> <img src={phone} /> &nbsp; Mobiles & Laptops</li>
                </Link>
                <Link to="/">
                  <li> <img src={game} /> &nbsp; Women Clothes</li>
                </Link>
                <Link to="/">
                  <li> <img src={electronics} /> &nbsp; Electronics</li>
                </Link>
                <Link to="/">
                  <li> <img src={saloon} /> &nbsp; Saloon & Spa</li>
                </Link>

              </div>
            </ul>

          </Nav>
        </Container>
      </div>
      <div className="header_Slider">
        <Slider />
      </div>

    </div>

  );
}
export default Header;
