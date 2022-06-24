import React, { useEffect, useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Relatedstoredata from './Relatedstordata';
import Locationdata from "../../components/Ad Details/Locationcarddata"
import Box from '@mui/material/Box';
import Addetails from "../../components/Ad Details/addetailsdata"
import Drawer from '@mui/material/Drawer';






const RelatedStoreSlider = (props) => {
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
        items: 3,
        partialVisibilityGutter: 1000 
      },
      desktop: {
        breakpoint: { max: 3000, min: 1438 },
        items: 3,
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
        <p className='youmay'>Related Stores</p>
        </div>
       </div>
      </div>
        <div className='Customerreviewcaruseldiv1  storeslider'>
        
          <Carousel
          // customRightArrow={<CustomRightArrow />}
          partialVisible={true} 
            responsive={responsive}
            infinite={true}
            arrows={true}
            renderArrowNext={true}
            autoPlay={true}
            className='CustomerreviewCarousel  py-3'
          >
            {Relatedstoredata.map((obj,index) => (
                            <div class="card"
                            onClick={()=>{
                              console.log("abc")
                              props.setState(true);
                            }}


                            style={{
                             width: '430px',
                             height: '325px',
                             marginTop:'3%'
                            }}>
                    <div>
                   
                           <img src={obj.heart} class="cardheart" alt="..."/>
                           <img src={obj.storeimage} class="card-img-top" alt="..."/>
                    </div>
                   
                   
                   
                             <div class="card-body " style={{marginTop:'2%',display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                               {/* <div style={{display:"flex",alignItems:"center"}}> */}
                               <div className='d-flex '>
                             <img src={obj.bandlogo} alt="..."/>
                             </div>
                             <div style={{width:"70%"}}>
                             <p 
                             class="card-text"
                              className='bandnam'
                              >{obj.bandname}</p>
                             <div 
                             style={{display:"flex",alignItems:'center'}}
                             className='d-flex locattioon'
                             >
                             <img src={obj.locationicongrey}
                             style={{marginRight:"2%"}}
                              class="locimg"
                               alt="..."/>
                             <p 
                             class="card-text g1market"
                             >{obj.G1MarketJoharTown}</p>
                             </div>
                             </div>
                             {/* </div> */}
                             <div className='d-flex justify-content-between'>
                               
                            
                   
                             <img  src={obj.pinkarrow} 
                             // class="pinkk" 
                             style={{width:"100%",marginTop: '78%'}}
                             alt="..."/>
                             </div>
                   
                   
                   
                     </div>
                   </div>
        
            ))}
          </Carousel>
          <div className='opactity3'></div>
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
  export default RelatedStoreSlider;


// RelatedStoreSlider