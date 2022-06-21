// Init
import React from "react";
import { Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

import bgImg from '../assets/headerImages/bgImg.svg';
import bgImgb from '../assets/headerImages/bgImgb.svg';
import bgGirl from '../assets/headerImages/bgGirl.svg';
import subImg from '../assets/headerImages/subImg.svg';
import cafe from '../assets/headerImages/cafe.svg';
import electronics from '../assets/headerImages/electronics.svg';
import football from '../assets/headerImages/football.svg';
import game from '../assets/headerImages/game.svg';
import hotels from '../assets/headerImages/hotels.svg';
import menclothes from '../assets/headerImages/menclothes.svg';
import womenclothes from '../assets/headerImages/womenclothes.svg';
import phone from '../assets/headerImages/phone.svg';
import restaurants from '../assets/headerImages/restaurants.svg';
import saloon from '../assets/headerImages/saloon.svg';
import Slider from "./Slider";

// Component
function Header() {
  return (
    <div>
      <div className="headerMain">
        <div className="bgImg">
          <img src={bgImg} />
        </div>
        <div className="bgGirl">
          <img src={bgGirl} />
          <span className="bgText">END OF SEASON</span>
          <span className="bgText1">SALE</span>
          <span className="bgText2">50% OFF</span>
          <img className="subImg" src={subImg} />
        </div>

        <div className="bgImgb">
          <img src={bgImgb} />
        </div>
        <Container>
          <Nav className="headerNav flex-column">

            <ul>
              <div className="listItems">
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
      <br />
      <div className="slider">
        <Slider />

      </div>
    </div>

  );
}
export default Header;
