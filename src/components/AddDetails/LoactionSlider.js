import React, { useEffect, useState } from 'react';

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import Locationdata from "./LocationCardData";
// import Right_Arrow from "../../assets/NextButton.svg";
import rightArrow from "../../assets/NextButton.png"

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
      breakpoint: { max: 2560, min: 1024 },
      items: 6
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 700, min: 500 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 500, min: 0 },
      items: 1
    }
  };
  const CustomRightArrow = ({ onClick, ...rest }) => {
    const {
      onMove,
      carouselState: { currentSlide, deviceType }
    } = rest;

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
      <div >
        <div className="Loaction_Slider_Main_Div ">

          <div className='opacity'></div>

          <Carousel


            responsive={responsive}
            infinite={true}
            arrows={true}
            renderArrowNext={true}
            // autoPlay={true}
            // customRightArrow={rightArrow}
            className='py-3'
          >
            {Locationdata.map((obj, index) => (

              <div className='container Location_sliderMoving_div  '>

                <div className="card "
                  onClick={() => {

                    props.setState(true);
                  }}


                  style={{
                    width: '100%',
                    height: '32%',



                  }}>
                  <div className="Loaction_slider_Image_Box">
                    {/* <img src={obj.EffectImage} class="dull_div " alt="..." /> */}

                    <img src={obj.heart} class="card_Heart " alt="..." />
                    <img src={obj.tag} class="trending_Card_Tags " />

                    <img src={obj.Cardimg1} class="card-img-top card_Image " alt="..." />


                    <div className="Loaction_slider_Image_Text">
                      <p className="card-text UptoText_White   ">{obj.upto}</p>
                      <p className="card-text Card_Date ">{obj.date}</p>

                    </div>

                  </div>

                  < div className="card-body j " >
                    <p className="card-text JunaidJamshaid_Card_Text ">{obj.JJunaidJamshaid}</p>
                    <div className='d-flex PIA_Card '>
                      <img src={obj.vectorlocation} alt="..." />
                      {/* <img src={RightArrow} alt="..." /> */}

                      <p className="card-text Pia_Text_with_JunaidJamshaid_Card_Text">{obj.pia}</p>
                    </div>
                  </div>

                </div>

              </div>



            ))}

          </Carousel>

          <div className='opacity2'></div>
        </div >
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