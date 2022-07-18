import React from 'react';
import picture from '../../assets/categories/Picture.png';
import picture2 from '../../assets/categories/Picture2.png';
import picture3 from '../../assets/categories/Picture3.png';
import picture4 from '../../assets/categories/Picture4.png';
import picture5 from '../../assets/categories/Picture5.png';
import picture6 from '../../assets/categories/Picture6.png';
import picture7 from '../../assets/categories/Picture7.png';
import picture8 from '../../assets/categories/Picture8.png';
import Next from '../../assets/categories/Next.svg'
const Categories = () => {
  return (
    <>
      <div className="mainHeading">
        <div className="mainP">
          <h1 style={{ display: 'flex' }}>
            Choose your <div className="Interest"> Interest</div>
          </h1>
          <p>from the following options,So we can give you better experience</p>
        </div>
      </div>

      <div className="maindiv">
        <div className="sub-detail">
          <div className="sub-detail-category">
            <h2>Categories</h2>
          </div>
          <div className="sub-detail-nextBtn">
            <img src={Next} alt="nextBTN" />
          </div>
        </div>

        <div className="subDiv">
          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture2} alt="Men Clothes" />
          </div>
          <div className="column">
            <img src={picture2} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture3} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture4} alt="Men Clothes" />
          </div>
        </div>
        <div className="subDiv">
          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture5} alt="Men Clothes" />
          </div>
          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture2} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture6} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture7} alt="Men Clothes" />
          </div>

          <div className="column">
            <div className="image-shadow"></div>
            <img src={picture8} alt="Men Clothes" />
          </div>
        </div>
      </div>
    </>
  );
};
export default Categories;
