// Init
import React from 'react';
import { Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
//Importing Pictures
import { mediaUrl } from '../../config';
import bgGirl from '../../assets/headerImages/bgGirl.svg';
import bgImgMultipleGirls from '../../assets/headerImages/bgImgMultipleGirls.svg';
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
                        <img className="cat_img" src={mediaUrl + item?.photo} /> &nbsp; {item.name}
                      </li>
                    </Link>
                  );
                })}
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
