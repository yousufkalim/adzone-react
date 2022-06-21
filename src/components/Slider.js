import React from 'react'
import { Carousel, Container } from 'react-bootstrap'
import sliderj from '../assets/headerImages/sliderj.svg';
import HnM from '../assets/headerImages/HnM.svg';
import aquiliq from '../assets/headerImages/aquiliq.svg';
import champion from '../assets/headerImages/champion.svg';
function Slider() {
    return (
        <div className='main1'>
            <Carousel>
                <Carousel.Item>
                    <Container>
                        <div className='MainSlider'>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain1"
                                    src={sliderj}
                                    alt="First slide"
                                />&nbsp;
                                <span>Junaid Jamshed</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain2"
                                    src={HnM}
                                    alt="Second slide"
                                />
                                <span>H&M</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain3"
                                    src={champion}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Champion</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain4"
                                    src={aquiliq}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Aquilic</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain1"
                                    src={sliderj}
                                    alt="First slide"
                                />&nbsp;
                                <span>Junaid Jamshed</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain2"
                                    src={HnM}
                                    alt="Second slide"
                                />
                                <span>H&M</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain3"
                                    src={champion}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Champion</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain4"
                                    src={aquiliq}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Aquilic</span>
                            </div>
                        </div>
                    </Container>
                </Carousel.Item>
                <Carousel.Item>
                    <Container>
                        <div className='MainSlider'>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain1"
                                    src={sliderj}
                                    alt="First slide"
                                />&nbsp;
                                <span>Junaid Jamshed</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain2"
                                    src={HnM}
                                    alt="Second slide"
                                />
                                <span>H&M</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain3"
                                    src={champion}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Champion</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain4"
                                    src={aquiliq}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Aquilic</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain1"
                                    src={sliderj}
                                    alt="First slide"
                                />&nbsp;
                                <span>Junaid Jamshed</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain2"
                                    src={HnM}
                                    alt="Second slide"
                                />
                                <span>H&M</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain3"
                                    src={champion}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Champion</span>
                            </div>
                            <div className='slidermain'>
                                <img
                                    className="d-block slidermain4"
                                    src={aquiliq}
                                    alt="Third slide"
                                />&nbsp;
                                <span>Aquilic</span>
                            </div>
                        </div>
                    </Container>
                </Carousel.Item>
            </Carousel>
        </div >
    )
}

export default Slider