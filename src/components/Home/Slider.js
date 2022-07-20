import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

//Importing LocationData file
import LocationData from "./LocationCardData.js"

const Slider = () => {
    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1440 },
            items: 8,
            partialVisibilityGutter: 8
          },
        tablet: {
            breakpoint: { max: 1440, min: 641 },
            items: 8,
        },
        mobile: {
            breakpoint: { max: 641, min: 0 },
            items: 3,
          },
    };
    return (
        <>
            <div className='carousel_Slider'>
                <div className='left_Gradiant'></div>
                <div className='right_Gradiant'></div>
                <Carousel
                    partialVisible={true}
                    responsive={responsive}
                    infinite={true}
                    arrows={true}
                    renderArrowNext={true}
                    autoPlay={true}
                    className="sliderCarousal"
                >
                    {LocationData.map((obj, index) => (
                    <div className='main_Slider' style={{ width: '150px', height: '85px' }}>
                            <div className='slider_Data'>
                                <img src={obj.sliderImage} />&nbsp;
                                <div className='slider_Data_Brand_Name'>
                                    <p>{obj.sliderText}</p>
                                </div>
                            </div>
                        </div>
                        ))}
                        </Carousel>
                        </div>
                        </>
                        );
                    };
export default Slider;