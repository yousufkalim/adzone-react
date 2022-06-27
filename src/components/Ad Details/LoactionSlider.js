import React, { useEffect, useState } from 'react';

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import Locationdata from "./LocationCardData"

const Sliderlocation = (props) => {
  let [reviews, setReviews] = useState([]);
  const ref = React.useRef();

  const [state, setState] = React.useState({});


  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }


    setState({ ...state, [anchor]: open });
  };


  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 2000, min: 1440 },
      items: 5,
      partialVisibilityGutter: 1000
    },
    desktop: {
      breakpoint: { max: 1440, min: 1024 },
      items: 3,
      partialVisibilityGutter: 10

      //   slidesToSlide: 5,
    },
    tablet: {
      breakpoint: {
        max: 1024
        , min: 641
      },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 641, min: 0 },
      items: 1,
    },
  };
  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType }
    } = rest;
    // onMove means if dragging or swiping in progress.
    return <button onClick={() => onClick()} />;
  };


  return (
    <>
      <div className='container-fluid  mt-5'>
        <div className='row'>
          <div className='col-1'></div>
          <div className='col'>
            <p className='you_May'>You may also like</p>
          </div>
        </div>
      </div>
      <div className='Customerreviewcaruseldiv1'>
        <div className='opacity'></div>

        <Carousel
          // customRightArrow={<CustomRightArrow />}
          partialVisible={false}
          responsive={responsive}
          infinite={true}
          arrows={true}
          renderArrowNext={true}
          autoPlay={true}
          className='CustomerreviewCarousel   py-3'
        >
          {Locationdata.map((obj, index) => (

            <div className='container  '>

              <div class="card card_Using_in_media"
                onClick={() => {

                  props.setState(true);
                }}


                style={{
                  width: '260px',
                  height: '325px',



                }}>
                <img src={obj.heart} class="card_Heart" alt="..." />
                <img src={obj.tag} class="trending_Card_Tags" />

                <img src={obj.Cardimg1} class="card-img-top" alt="..." />

                <p className="card-text UptoText_White" style={{ marginLeft: '3%' }}>{obj.upto}</p>
                <p className="card-text Card_Date" style={{ marginLeft: '3%' }}>{obj.date}</p>




                <div className="card-body j">
                  <p className="card-text" style={{ marginTop: '-1%', fontSize: '19px' }}>{obj.JJunaidJamshaid}</p>
                  <div className='d-flex PIA_Card'>
                    <img src={obj.vectorlocation} class="" alt="..." />
                    <p className="card-text" style={{ marginLeft: '3%' }}>{obj.pia}</p>
                  </div>
                </div>

              </div>

            </div>



          ))}

        </Carousel>

        <div className='opacity2'></div>
      </div >



      <div className='mt-5'></div>
      <Drawer
        anchor={"K"}
        open={state["K"]}
        onClose={toggleDrawer("K", false)}
      >

      </Drawer>
    </>
  );
};
export default Sliderlocation;