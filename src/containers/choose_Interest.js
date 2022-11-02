import React, { useEffect, useState } from 'react';
import Categories from '../components/choose_Interest/Categories';
import StoreCompanies from '../components/choose_Interest/storeCompanies';
import InterestSales from '../components/choose_Interest/InterestSales';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import { ReactComponent as TickIcon } from '../assets/chooseInterest/tickIcon.svg';
import { ReactComponent as Next } from '../assets/chooseInterest/nextIcon.svg';
import { toast } from 'react-toastify';
import API from '../api';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '60%',
  bgcolor: 'background.paper',
  borderRadius: '20px',
  boxShadow: 24,
  outline: 'none'
};

function Choose_Interest(props) {
  const user = JSON.parse(localStorage.getItem('user'));
  const [allCategories, setAllCategories] = useState([]);
  const [allBrands, setAllBrands] = useState([]);
  const [allSaleTypes, setAllSaleTypes] = useState();
  const [categoryIds, setCategoryId] = useState(user?.interest?.categories);
  const [brandId, setBrandId] = useState(user?.interest?.brands);
  const [saleId, setSaleId] = useState(user?.interest?.sale_type);

  const handleClose = () => props.setOpen(false);
  useEffect(() => {
    getAllCategories();
    getAllSaleTypes();
  }, []);

  useEffect(() => {
    if (categoryIds.length > 0) {
      getAllBrands();
    }
  }, [categoryIds]);
  console.log('categoryId', categoryIds);
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1440 },
      items: 1,
      partialVisibilityGutter: 8
    },
    tablet: {
      breakpoint: { max: 1440, min: 641 },
      items: 1
    },
    mobile: {
      breakpoint: { max: 641, min: 0 },
      items: 1
    }
  };
  const ButtonGroup = ({ next, previous, goToSlide, ...rest }) => {
    const {
      carouselState: { currentSlide }
    } = rest;
    return (
      <div
        className="carousel-button-group"
        style={{ position: 'absolute', right: '5%', top: '23%' }}>
        {currentSlide === 4 ? (
          <>
            <Fab
              className="rightIcon"
              onClick={() => {
                localStorage.setItem('flag', true);
                putInterestSaleType();
                props.setOpen(false);
              }}>
              <TickIcon />
            </Fab>
          </>
        ) : currentSlide === 2 ? (
          <>
            <Fab
              className="rightIcon"
              onClick={() => {
                console.log(
                  '🚀 ~ file: choose_Interest.js ~ line 79 ~ ButtonGroup ~ categoryId',
                  categoryIds
                );
                if (categoryIds.length > 0) {
                  goToSlide(currentSlide + 1);
                  putInterestCateogory();
                } else {
                  toast.error('Please select cateogry');
                }
              }}>
              <Next />
            </Fab>
          </>
        ) : (
          <>
            <Fab
              className="rightIcon"
              onClick={() => {
                goToSlide(currentSlide + 1);
                putInterestBrand();
              }}>
              <Next />
            </Fab>
          </>
        )}
      </div>
    );
  };

  const getAllCategories = async () => {
    await API('get', `/categories`).then(res => {
      console.log('cat', res.data);
      setAllCategories(res.data);
    });
  };
  const getAllBrands = async () => {
    await API('post', `/brands/getBrandsByCategory`, { categories: categoryIds }).then(res => {
      console.log('getAllBrandsgetAllBrands', res);
      setAllBrands(res.data);
    });
  };
  const getAllSaleTypes = async () => {
    await API('get', `/saletypes`).then(res => {
      setAllSaleTypes(res.data);
    });
  };
  const putInterestCateogory = async () => {
    await API('put', `/users/InterestCategory/${user._id}`, { categories: categoryIds }).then(
      res => {
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }
    );
  };
  const putInterestBrand = async () => {
    await API('put', `/users/InterestBrand/${user._id}`, { brands: brandId }).then(res => {
      console.log('res--->InterestBrand', res);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    });
  };
  const putInterestSaleType = async () => {
    await API('put', `/users/InterestSale/${user._id}`, { sale: saleId }).then(res => {
      console.log('res--->sale', res);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    });
  };
  return (
    <div>
      <Modal
        open={props.open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <Box sx={style}>
          <Carousel
            partialVisible={true}
            responsive={responsive}
            infinite={true}
            arrows={false}
            renderArrowNext={true}
            autoPlay={false}
            className="interest_carousel"
            customButtonGroup={<ButtonGroup />}>
            <Categories
              allCategories={allCategories}
              putInterestCateogory={putInterestCateogory}
              setCategoryId={setCategoryId}
              categoryId={categoryIds}
            />

            <StoreCompanies allBrands={allBrands} brandId={brandId} setBrandId={setBrandId} />
            <InterestSales allSaleTypes={allSaleTypes} setSaleId={setSaleId} saleId={saleId} />
          </Carousel>
        </Box>
      </Modal>
    </div>
  );
}
export default Choose_Interest;
