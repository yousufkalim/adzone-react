import React from 'react'
import { Container } from 'react-bootstrap';
import LoopIcon from '@mui/icons-material/Loop';
import Popular_sale_card from '../Common/Popular_Sales/Popular_sale_card';


function PopularSales() {
    return (
        <Container>
            <div className='popular_Sales_Main'>
                < h1 className='popular_Sales_Heading' > Popular Sales</h1 >
                <hr className='popular_Sales_Line' />
                <p className='popular_Sales_Desc'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>


            </div >
            <Popular_sale_card />
            <div className='load_More_Sales  '>
                <LoopIcon className='load_More_Sales_Icon ' />&nbsp;&nbsp;
                <a href='#'>Load More</a>
            </div>
        </Container >
    )
}

export default PopularSales;