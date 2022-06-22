import React from 'react';
import { Container } from 'react-bootstrap';
import loadmore from '../assets/popularSales/loadmore.svg';

function PopularStore() {
    return (
        <Container>
            <div className='popularStoreMain'>
                <h1 className='popularStoreText1'>Popular Stores</h1>
                <hr className='popularStoreLine' />
                <p className='popularStoreText2'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>


                <div className='loadMoreStore'>
                    <img src={loadmore} />&nbsp;&nbsp;
                    <a href='#'>Load More</a>
                </div>
            </div>
        </Container>
    )
}

export default PopularStore;