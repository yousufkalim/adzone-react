import * as React from 'react';
import { useState } from 'react';
import Categories from '../components/choose_Interest/Categories';
import StoreCompanies from '../components/choose_Interest/StoreCompanies';
import InterestSales from '../components/choose_Interest/InterestSales';
// import ProgressBar from '../components/choose_Interest/progressBar';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "60%",
    bgcolor: 'background.paper',
    borderRadius:'20px',
    boxShadow: 24,
  };
  

function Choose_Interest(){
    
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1440 },
            items: 1,
            partialVisibilityGutter: 8,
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
    <Button onClick={handleOpen}>Open modal</Button>
    <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="interestModal">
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
        </Box>
        </Modal>
    </div>
    )
}
export default Choose_Interest;