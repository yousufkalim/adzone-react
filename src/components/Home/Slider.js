import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Locationdata from "./LocationCardData.js"
const Slider = () => {
    const responsive = {

        tablet: {
            breakpoint: { max: 1440, min: 1024 },
            items: 6,
        },
        mobile: {
            breakpoint: { max: 1024, min: 631 },
            items: 1,
        },

    };
    return (
        <>
            <div>
                <Carousel
                    // customRightArrow={<CustomRightArrow />}
                    partialVisible={true}
                    responsive={responsive}
                    infinite={true}
                    arrows={true}
                    renderArrowNext={true}
                    autoPlay={true}
                >
                    {Locationdata.map((obj, index) => (
                        <div className='main_Slider
                        '
                            style={{
                                width: '200px',
                                height: '100px'
                            }}
                        >
                            <div className='slider_Data'>
                                <img src={obj.sliderj} />
                                &nbsp;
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