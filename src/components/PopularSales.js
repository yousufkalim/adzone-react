import React from 'react'
import { Container } from 'react-bootstrap';
import loadmore from '../assets/popularSales/loadmore.svg'

function PopularSales() {
    return (
        <Container>
            <div className='popularSalesMain'>
                <h1 className='popularText1'>Popular Sales</h1>
                <hr className='popularLine' />
                <p className='popularText2'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>


                <div className='loadMore'>
                    <img src={loadmore} />&nbsp;&nbsp;
                    <a href='#'>Load More</a>
                </div>
            </div>
        </Container>
    )
}

export default PopularSales;