import React, { useEffect, useState } from 'react';

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Drawer from '@mui/material/Drawer';
import Locationdata from "../../components/Ad Details/Locationcarddata"
import Box from '@mui/material/Box';
import Addetails from "../../components/Ad Details/addetailsdata"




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
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
      partialVisibilityGutter: 1000 
    },
    desktop: {
      breakpoint: { max: 3000, min: 1438 },
      items: 5,
      partialVisibilityGutter: 10

      //   slidesToSlide: 5,
    },
    tablet: {
      breakpoint: { max: 1438, min: 641 },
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
      <p className='youmay'>You may also like</p>
      </div>
     </div>
    </div>
      <div className='Customerreviewcaruseldiv1'>
      <div className='opactity'></div>
      
        <Carousel
        // customRightArrow={<CustomRightArrow />}
        partialVisible={true} 
          responsive={responsive}
          infinite={true}
          arrows={true}
          renderArrowNext={true}
          autoPlay={true}
          className='CustomerreviewCarousel   py-3'
        >
          {Locationdata.map((obj,index) => (
                
               <div className='container '>
             
                <div class="card border" 
                 onClick={()=>{
                  console.log("abc")
                  props.setState(true);
                }}
                  
                 
                 style={{
                  width: '260px',
                  height: '325px', 
                
              
             }}>
              <img src={obj.heart} class="cardheart" alt="..."/>
              <img src={obj.tag} class="trendss"/>

              <img src={obj.Cardimg1} class="card-img-top" alt="..."/>

              <p className="card-text upptoo" style={{marginLeft:'3%'}}>{obj.upto}</p>
              <p className="card-text datee" style={{marginLeft:'3%'}}>{obj.date}</p>

              


              <div className="card-body j">
                <p  className="card-text"style={{marginTop:'-1%',fontSize:'19px'}}>{obj.JJunaidJamshaid}</p>
              <div className='d-flex ppiaa'>
              <img src={obj.vectorlocation} class="" alt="..."/>
              <p className="card-text" style={{marginLeft:'3%'}}>{obj.pia}</p>
              </div>
              </div>
              
           </div> 

           </div>


      
          ))}

        </Carousel>

        <div className='opactity2'></div>
      </div>
      


      <div className='mt-5'></div>
      <Drawer
            anchor={"K"}
            open={state["K"]}
            onClose={toggleDrawer("K",false)}
          >
        
          </Drawer>
    </>
  );
};
export default Sliderlocation;