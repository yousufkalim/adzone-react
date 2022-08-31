import React, { useState } from 'react';

// import { setState } from 'react';
import Tick from '../../assets/chooseInterest/Tick.svg';
import ProgressBar from 'react-bootstrap/ProgressBar';
import InterestSalesDataFile from './InterestSalesDataFile';
import picture6 from '../../assets/chooseInterest/Picture6.svg';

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

const InterestSales = (props) => {
  const [select, setSelect] = useState(false);
  const selectHandler = () => {
    setSelect(true);
  };
  const val = 100;
  return (
    <div>
      <ProgressBar now={val} style={{ borderRadius: '15px 15px 0px 0px' }} />
      <div className='mainDiv'>
        <div className='mainHeading'>
          <div className='description'>
            <p>
              Choose your <span>Interests</span>{' '}
            </p>
          </div>
          <div className='pageNumber'>
            <p>3/3</p>
          </div>
        </div>
        <div className='headingDescription'>
          <p>
            from following options, So we can <br /> give you better experience{' '}
          </p>
        </div>
        <div className='subDetail'>
          <div className='sub-detail-category'>
            <p>Sales</p>
          </div>
        </div>

        <div className='cartsDiv'>
          <div className='cartsSubDiv'>
            <Grid container spacing={2}>
              {props.allSaleTypes?.sales?.map((obj, index) => (
                <Grid item sx={12} md={2.4} lg={2.4}>
                  <div className='column'>
                    <div className='image-shadow'></div>
                    <div className='imageDiv'>
                      <img
                        className='divImage'
                        src={picture6}
                        onClick={() => {
                          props.saleId?.includes(obj._id)
                            ? props.setSaleId((prev) => {
                                prev = prev.filter((item) => item !== obj._id);
                                return [...prev];
                              })
                            : props.setSaleId((prev) => {
                                prev.push(obj._id);
                                return [...prev];
                              });
                        }}
                      />
                    </div>
                    <div className='imageText'>
                      <div className='imageTextDescription'>
                        <span>{obj.name}</span>
                      </div>
                    </div>
                    <div className='checkIcon'>
                      {props.saleId?.includes(obj._id) ? (
                        <>
                          <img src={Tick} />
                        </>
                      ) : (
                        ''
                      )}
                    </div>
                  </div>
                </Grid>
              ))}
            </Grid>
          </div>
        </div>
      </div>
    </div>
  );
};
export default InterestSales;
