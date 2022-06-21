// Init
import React from "react";
import { Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

import bgImg from '../assets/headerImages/bgImg.svg';
import bgImgb from '../assets/headerImages/bgImgb.svg';
import bgGirl from '../assets/headerImages/bgGirl.svg';
import subImg from '../assets/headerImages/subImg.svg';

// Component
export default function Header() {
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
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
              <Link to="/"><li>Women Clothes</li></Link>
            </ul>

          </Nav>
        </Container>
      </div>
    </div>

  );
}
