import React from 'react'
import { Container } from 'react-bootstrap';
import mobilePic from '../assets/add/mobilePic.svg';
import appleLogo from '../assets/add/appleLogo.svg';
import googleLogo from '../assets/add/googleLogo.svg';

function AppAdd() {
    return (
        <div className='appAddMain'>
            <Container>
                <div className='appMain'>
                    <div className=''>
                        <img className='mobileImage1' src={mobilePic} />
                    </div>
                    <div className='appText'>
                        <h1 className='appText1'>Download AdZone App Now</h1>
                        <p className='appText2'>It is a long established fact that a reader will
                            be distracted by the readable.
                            It is a long established fact that a reader will
                            be distracted by the readable.
                            It is a long established fact that a reader will
                            be distracted by the readable.</p>
                        <div className='logoImage'>
                            <div className='applePic'>
                                <img src={appleLogo} />
                            </div>&nbsp;&nbsp;
                            <div className='googlePic'>
                                <img src={googleLogo} />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default AppAdd;