import React from 'react'
import { Container } from 'react-bootstrap';

//Importing Images
import sales from '../../assets/cartimages/sales.svg';
import trending from '../../assets/cartimages/trending.svg';
import Stores from '../../assets/cartimages/Stores.svg';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

function Carts() {
    return (
        <Container>
            <Box sx={{ flexGrow: 1 }}  >
                <Grid container spacing={4} >
                    <Grid item xs={12} md={4} sm={12} >
                        <Item style={{ boxShadow: 'none' }}>
                            <div className='cartSale'>
                                <div className='saleTextMain'>
                                    <p className='saleText'>Sales</p>
                                    <p1 className='sale_Text_Desc'>Enjoy up to 70% off and more</p1>
                                </div>
                                <div className='salesImage'>
                                    <img style={{objectFit:"cover"}} src={sales} />
                                </div>
                            </div>
                        </Item>
                    </Grid>
                    <Grid item xs={12} md={4} sm={12}>
                        <Item style={{ boxShadow: 'none' }}>
                            <div className='cartTrending'>
                                <div className='trendingTextMain'>
                                    <p className='trendingText'>Trending</p>
                                    <p1 className='trending_Text_Desc'>Explore the Ads and Stores <br />of users choice</p1>
                                </div>
                                <div className='trendingImage'>
                                    <img src={trending} />
                                </div>
                            </div>
                        </Item>
                    </Grid>
                    <Grid item xs={12} md={4} sm={12}>
                        <Item style={{ boxShadow: 'none' }}>
                            <div className='cartMain'>
                                <div className='cartStore'>
                                    <div className='storeTextMain'>
                                        <p className='storeText'>Stores</p>
                                        <p1 className='store_Text_Desc'>Explore discount sales <br />before next visit!</p1>
                                    </div>
                                    <div className='storeImage'>
                                        <img src={Stores} />
                                    </div>
                                </div>
                            </div>
                        </Item>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    )
}
export default Carts;