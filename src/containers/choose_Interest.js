import React from 'react';
import Categories from '../components/choose_Interest/Categories';
import StoreCompanies from '../components/choose_Interest/storeCompanies';
import InterestSales from '../components/choose_Interest/InterestSales';
// import ProgressBar from '../components/choose_Interest/progressBar';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ProgressBar from 'react-bootstrap/ProgressBar';

function choose_Interest() {
    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1440 },
            items: 1,
            partialVisibilityGutter: 8
          },
        tablet: {
            breakpoint: { max: 1440, min: 641 },
            items: 1,
        },
        mobile: {
            breakpoint: { max: 641, min: 0 },
            items: 1,
          },
    };
    
  return (
    <div>
        <Carousel className='interestCarousal'
        partialVisible={true}
        responsive={responsive}
        infinite={true}
        arrows={true}
        renderArrowNext={true}
        autoPlay={false}>

        <Categories />
        <StoreCompanies />
        <InterestSales />
        </Carousel>
    </div>
  )
}
export default choose_Interest;