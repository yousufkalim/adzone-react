import React from 'react';
import footerBackGround from '../../assets/footer/footerBackGround.svg';
import footer_Logo from '../../assets/footer/footer_Logo.svg';
import CopyrightIcon from '@mui/icons-material/Copyright';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import mobilePic from '../../assets/add/mobilePic.png';
import appleLogo from '../../assets/add/appleLogo.svg';
import googleLogo from '../../assets/add/googleLogo.svg';
import { Container } from 'react-bootstrap';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

function Footer(props) {
    return (
        <>
        {props.footerAdd &&(
            <div className='app_Add_Main' style={{marginBottom:"-8%"}}>
            <Container>
                <div className='container'>
                    <div className='row app_Add_Row_Div'>
                        <div className='mobile_Image_Div col-lg-5 col-xl-6 col-md-12 col-sm-12'>
                            <img className='mobile_Image1' src={mobilePic} />
                        </div>
                        <div className='app_Text col-lg-5 col-xl-6 col-md-12 col-sm-12'>
                            <h1 className='app_Add_Heading'>Download AdZone App Now</h1>
                            <p className='app_Add_Desc'>It is a long established fact that a reader will
                                be distracted by the readable.
                                It is a long established fact that a reader will
                                be distracted by the readable.
                                It is a long established fact that a reader will
                                be distracted by the readable.</p>
                            <div className='logo_Image'>
                                <div className='applePic'>
                                    <img src={appleLogo} />
                                </div>&nbsp;&nbsp;
                                <div className='googlePic'>
                                    <img src={googleLogo} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
            </div >
        )}
        <div className='footer_Main'>
            <div>
                <img className='footer_Image' src={footerBackGround} />
            </div>
            <div className='footer_Grid'>
                <Grid container spacing={2} className="footer_Container">
                    <Grid item xs={5}>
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
                    </Grid>
                    <Grid item xs={2} >
                        <div className='footer_Text_Focus'>
                            <h2>Focus</h2>
                            <ul>
                                <li>Clothing Ads</li>
                                <li>Food Ads</li>
                                <li>Electronics Ads</li>
                                <li>Fast Food Ads</li>
                            </ul>
                        </div>
                    </Grid>
                    <Grid item xs={3}>
                        <div className='footer_Text_Contact_Information'>
                            <h2>Contact Information</h2>
                            <p> Al Imam Saud Ibn Abdul Aziz Branch Rd,
                                An Nuzhah, Riyadh 12474,
                                Saudi Arabia
                            </p>
                        </div>
                    </Grid>
                    <Grid item xs={2}>
                        <div className='footer_Text_Privacy_Policy'>
                            <h2>Privacy policy</h2>
                            <ul>
                                <li>Cookies</li>
                                <li>Terms and Service</li>
                            </ul>
                        </div>
                    </Grid>
                </Grid>
                </div>
            <div className='footer_Copyrights'>
                <div className='footer_Copyrights_Divider'></div>
                <Typography>
                        <div className='footer_Copyrights_Text_Div'>
                            <div className='footer_Copyrights_Text'>
                                <CopyrightIcon className='CopyrightIcon' />
                                <p>2022 <span>Adzone</span>, Developed by&nbsp;
                                    <a href='#'>Falcon Consulting</a>.
                                    All rights reserved.
                                </p>
                            </div>
                            <div className='footer_Copyrights_Icons'>
                                <FacebookIcon className='facebookIcon' />&nbsp;
                                <TwitterIcon className='twitterIcon' />&nbsp;
                                <InstagramIcon className='instagramIcon' />
                            </div>
                        </div>
                </Typography>
            </div>
        </div>
        </>
    )
}

export default Footer;