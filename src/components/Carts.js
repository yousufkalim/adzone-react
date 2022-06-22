import React from 'react'
import { Container } from 'react-bootstrap';
import sales from '../assets/cartimages/sales.svg';
import trending from '../assets/cartimages/trending.svg';
import Stores from '../assets/cartimages/Stores.svg';

function Carts() {
    return (
        <Container>
            <div className='cartMain'>

                <div className='cartSale'>
                    <div className='saleTextMain'>
                        <p className='saleText'>Sales</p>
                        <p1 className='saleText1'>Enjoy up to 70% off and more</p1>
                    </div>
                    <div className='salesImage'>
                        <img src={sales} />
                    </div>
                </div>

                <div className='cartTrending'>
                    <div className='trendingTextMain'>
                        <p className='trendingText'>Trending</p>
                        <p1 className='trendingText1'>Explore the Ads and Stores <br />of users choice</p1>
                    </div>
                    <div className='trendingImage'>
                        <img src={trending} />
                    </div>
                </div>
                <div className='cartStore'>
                    <div className='storeTextMain'>
                        <p className='storeText'>Stores</p>
                        <p1 className='storeText1'>Explore discount sales <br />before next visit!</p1>
                    </div>
                    <div className='storeImage'>
                        <img src={Stores} />
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default Carts;