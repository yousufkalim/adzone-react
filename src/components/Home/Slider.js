import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

//Importing LocationData file
import LocationData from "./LocationCardData.js"

const Slider = () => {
    const responsive = {
        tablet: {
            breakpoint: { max: 1440, min: 1024 },
            items: 8,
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