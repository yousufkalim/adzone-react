import React, { useState } from 'react';

// import { setState } from 'react';
import Tick from '../../assets/chooseInterest/Tick.svg';
import ProgressBar from 'react-bootstrap/ProgressBar';
import CategoriesDataFile from './CategoriesDataFile';
import picture from '../../assets/chooseInterest/Picture.svg';
import shirtIcon from '../../assets/chooseInterest/shirtIcon.svg';

import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const Categories = (props) => {
  const [select, setSelect] = useState(false);
  const selectHandler = () => {
    setSelect(true);
  };
  const val = 30;
  return (
    <>
      <ProgressBar now={val} style={{ borderRadius: '15px 15px 0px 0px' }} />
      <div className='mainDiv'>
        <div className='mainHeading'>
          <div className='description'>
            <p>
              Choose your <span>Interests</span>{' '}
            </p>
          </div>
          <div className='pageNumber'>
            <p>1/3</p>
          </div>
        </div>
        <div className='headingDescription'>
          <p>
            from following options, So we can <br /> give you better experience{' '}
          </p>
        </div>
        <div className='subDetail'>
          <div className='sub-detail-category'>
            <p>Categories</p>
          </div>
        </div>
        <div className='cartsDiv'>
          <div className='cartsSubDiv'>
            <Grid container spacing={2}>
              {props.allCategories?.categories?.map((obj, index) => (
                <Grid item sx={12} md={2.4} lg={2.4}>
                  <div className='column'>
                    <div className='image-shadow'></div>
                    <div className='imageDiv'>
                      <img
                        className='divImage'
                        src={picture}
                        alt=''
                        onClick={() => {
                          props.categoryId.includes(obj._id)
                            ? props.setCategoryId((prev) => {
                                prev = prev.filter((item) => item !== obj._id);
                                return [...prev];
                              })
                            : props.setCategoryId((prev) => {
                                prev.push(obj._id);
                                return [...prev];
                              });
                        }}
                      />
                    </div>
                    <div className='imageText'>
                      <div className='imageTextIcon'>
                        <img src={shirtIcon} />
                      </div>
                      <div className='imageTextDescription'>
                        <span>&nbsp; {obj.name}</span>
                      </div>
                    </div>
                    {/* {select && ( */}
                    <div className='checkIcon'>
                      {props.categoryId?.includes(obj._id) ? (
                        <>
                          <img src={Tick} />
                        </>
                      ) : (
                        ''
                      )}
                    </div>
                    {/* )} */}
                  </div>
                </Grid>
              ))}
            </Grid>
          </div>
        </div>
      </div>
    </>
  );
};
export default Categories;
