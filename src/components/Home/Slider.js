import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import junaidJamshed from '../../assets/headerImages/junaidJamshed.svg';
import AquaImg from '../../assets/headerImages/AquaImg.svg';
import ChampImg from '../../assets/headerImages/ChampImg.svg';
import HmImg from '../../assets/headerImages/HmImg.svg';
//Importing LocationData file
import LocationData from './LocationCardData.js';

const subdata = [
  {
    title: 'Junain Jamshed',
    SrcImg: junaidJamshed
  },
  {
    title: 'Junain Jamshed',
    SrcImg: AquaImg
  },
  {
    title: 'Junain Jamshed',
    SrcImg: ChampImg
  },
  {
    title: 'Junain Jamshed',
    SrcImg: HmImg
  },
  {
    title: 'Junain Jamshed',
    SrcImg: junaidJamshed
  },
  {
    title: 'Junain Jamshed',
    SrcImg: AquaImg
  },
  {
    title: 'Junain Jamshed',
    SrcImg: ChampImg
  },
  {
    title: 'Junain Jamshed',
    SrcImg: HmImg
  }
];

const Slider = props => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1250 },
      items: 8,
      partialVisibilityGutter: 8
    },
    tablet: {
      breakpoint: { max: 1250, min: 641 },
      items: 6
    },
    mobile: {
      breakpoint: { max: 641, min: 0 },
      items: 3
    }
  };
  return (
    <>
      <div className="carousel_Slider">
        <div className="carousel_Slider_Sub_Div">
          <div className="left_Gradiant"></div>
          <div className="right_Gradiant"></div>
          {props?.allBrands?.length > 0 && (
            <Carousel
              partialVisible={true}
              responsive={responsive}
              infinite={true}
              // arrows={true}
              // renderArrowNext={true}
              // autoPlay={true}
              className="sliderCarousal">
              {/* {props?.allBrands?.map((obj, index) => ( */}
              {subdata.map((obj, index) => (
                <div className="main_Slider">
                  <div className="slider_Data">
                    {/* {console.log(obj?.picture, 'obj?.picture', process.env.REACT_APP_SERVER_URL_MEDIA)} */}
                    <img
                      className="slider_Data_Image"
                      // src={
                      //   `${process.env.REACT_APP_SERVER_URL_MEDIA}${obj?.picture}`
                      //     ? `${process.env.REACT_APP_SERVER_URL_MEDIA}${obj?.picture}`
                      //     : junaidJamshed
                      // }
                      src={obj.SrcImg}
                      alt="/"
                    />
                    &nbsp;
                    <div className="slider_Data_Brand_Name">
                      <span>{obj.title}</span>
                      {/* <span>{obj?.name}</span> */}
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          )}
        </div>
      </div>
    </>
  );
};
export default Slider;
