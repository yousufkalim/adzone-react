import React from 'react';
import { Container } from 'react-bootstrap'
import footerBackGround from '../../assets/footer/footerBackGround.svg';
import footer_Logo from '../../assets/footer/footer_Logo.svg';
import CopyrightIcon from '@mui/icons-material/Copyright';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Typography } from '@mui/material';
function Footer() {
    return (
        <div className='footer_Main'>
            <img className='footer_Image' src={footerBackGround} />
            <Container>
                <div className='footer_Text'>
                    <div className='footer_Text_Adzone'>
                        <div className='footer_Logo_Div'>
                            <img className='footer_Logo' src={footer_Logo} />
                            <div>
                                <h1>AdZone</h1>
                            </div>
                        </div>
                        <p>Lorem Ipsum is simply dummy<br /> text of the printing and<br />
                            typesetting industry</p>
                    </div>
                    <div className='footer_Text_Focus'>
                        <h2>Focus</h2>
                        <ul>
                            <li>Clothing Ads</li>
                            <li>Food Ads</li>
                            <li>Electronics Ads</li>
                            <li>Fast Food Ads</li>
                        </ul>
                    </div>
                    <div className='footer_Text_Contact_Information'>
                        <h2>Contact Information</h2>
                        <ul>
                            <li>Al Imam Saud Ibn Abdul<br /> Aziz Branch Rd,<br />
                                An Nuzhah, Riyadh <br />12474,<br />
                                Saudi Arabia</li>
                        </ul>
                    </div>
                    <div className='footer_Text_Privacy_Policy'>
                        <h2>Privacy policy</h2>
                        <ul>
                            <li>Cookies</li>
                            <li>Terms and Service</li>
                        </ul>
                    </div>

                </div>
            </Container>
            <div className='footer_Copyrights'>
                <hr className='footer_Copyrights_Line' />
                <Container>
                    <Typography>
                        <div className='footer_Copyrights_Text_Div'>
                            <div className='footer_Copyrights_Text'>
                                <CopyrightIcon />
                                <p>2022 <span>Adzone</span>, Developed by&nbsp;
                                    <a href='#'>Falcon Consulting</a>.
                                    All rights reserved.
                                </p>
                            </div>
                            <div className='footer_Copyrights_Icons'>
                                <FacebookIcon />&nbsp;
                                <TwitterIcon />&nbsp;
                                <InstagramIcon />
                            </div>
                        </div>
                    </Typography>
                </Container>
            </div>
        </div>
    )
}

export default Footer;