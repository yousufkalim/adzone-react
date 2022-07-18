 import React, { useState } from 'react';

// import { setState } from 'react';
import picture from '../../assets/chooseInterest/Picture.svg';
import picture2 from '../../assets/chooseInterest/Picture2.svg';
import picture3 from '../../assets/chooseInterest/Picture3.svg';
import picture4 from '../../assets/chooseInterest/Picture4.svg';
import picture5 from '../../assets/chooseInterest/Picture5.svg';
import picture6 from '../../assets/chooseInterest/Picture6.svg';
import picture7 from '../../assets/chooseInterest/Picture7.svg';
import picture8 from '../../assets/chooseInterest/Picture8.svg';
import nextIcon from '../../assets/chooseInterest/nextIcon.svg';
import shirtIcon from '../../assets/chooseInterest/shirtIcon.svg';
import girlsIcon from '../../assets/chooseInterest/girlsIcon.svg';
import footballIcon from '../../assets/chooseInterest/footballIcon.svg';
import restaurantIcon from '../../assets/chooseInterest/restaurantIcon.svg';
import cafeIcon from '../../assets/chooseInterest/cafe.svg';
import buildingIcon from '../../assets/chooseInterest/buildingIcon.svg';
import phoneIcon from '../../assets/chooseInterest/phoneIcon.svg';
import gameIcon from '../../assets/chooseInterest/gameIcon.svg';
import salonandSpaIcon from '../../assets/chooseInterest/salonandSpa.svg';
import martIcon from '../../assets/chooseInterest/martIcon.svg';
import Tick from "../../assets/chooseInterest/Tick.svg";
import ProgressBar from 'react-bootstrap/ProgressBar';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';



const Categories = () => {
  const [select, setSelect] = useState(false);
  const selectHandler=()=>{
    setSelect(true);
  }
  const val = 30;
  return (
    <>
    <ProgressBar now={val} />
     
   
   
    <div className='mainDiv'>
      <div className="mainHeading">
        <div className='description'>
            <p>Choose your <span>Interests</span> </p>
        </div>
        <div className='pageNumber'>
            <p>1/3</p>
        </div>
      </div>
      <div className='headingDescription'>
        <p>from following options, So we can <br/> give you better experience </p>
      </div>
      <div className="subDetail">
          <div className="sub-detail-category">
            <p>Categories</p>
          </div>
        </div>
        
      <div className="cartsDiv">
        <div className="subDiv">
          <div className="column">
          
            <div className="image-shadow">
              {/* {select && (
                <CheckCircleIcon className='checkIcon'/>
              )} */}
            </div>
            <div className='imageDiv'>
            <img className='divImage' src={picture} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={shirtIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Men Clothes</p>
                </div>
            </div>
          </div>

          <div className="column">
          <div className="image-shadow" onClick={selectHandler}>
              {select && (
                <CheckCircleIcon className='checkIcon'/>
              )}
            </div>
            <div className='imageDiv'>
            <img className='divImage' src={picture2} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={girlsIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Women Clothes</p>
                </div>
            </div>
          </div>
          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture3} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={footballIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Sports</p>
                </div>
            </div>
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture4} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={restaurantIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Restaurants</p>
                </div>
            </div>
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture5} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={cafeIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Cafe</p>
                </div>
            </div>
          </div>
        </div>
        <div className="subDiv">
        <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture6} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={buildingIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Hotel & Resorts</p>
                </div>
            </div>
          </div>
          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture7} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={phoneIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Mobile & Laotops</p>
                </div>
            </div>
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture8} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={gameIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; E-Gaming</p>
                </div>
            </div>
          </div>
          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture3} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={salonandSpaIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Salon & Spa</p>
                </div>
            </div>
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <div className='imageDiv'>
            <img className='divImage' src={picture} alt="Men Clothes" />
            </div>
            <div className='imageText'>
                <div className='imageTextIcon'>
                <img src={martIcon} />
                </div>
                <div className='imageTextDescription'>
                    <p>&nbsp; Grocery</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};
export default Categories;