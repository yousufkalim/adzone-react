import React, { useState } from 'react';

// import { setState } from 'react';
import Tick from '../../assets/chooseInterest/Tick.svg';
import ProgressBar from 'react-bootstrap/ProgressBar';
import StoreCompaniesDataFile from './StoreCompaniesDataFile';
import picture2 from '../../assets/chooseInterest/Picture2.svg';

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

const StoreCompanies = (props) => {
  const [select, setSelect] = useState(false);
  const selectHandler = () => {
    setSelect(true);
  };
  const val = 66;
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
            <p>2/3</p>
          </div>
        </div>
        <div className='headingDescription'>
          <p>
            from following options, So we can <br /> give you better experience{' '}
          </p>
        </div>
        <div className='subDetail'>
          <div className='sub-detail-category'>
            <p>Store/Companies</p>
          </div>
        </div>
        <div className='cartsDiv'>
          <div className='cartsSubDiv'>
            <Grid container spacing={2}>
              {props.allBrands?.brands?.map((obj, index) => (
                <Grid item sx={12} md={2.4} lg={2.4}>
                  <div className='column'>
                    <div className='image-shadow'></div>
                    <div className='imageDiv'>
                      {console.log(props.brandId, 'props.brandId')}
                      <img
                        className='divImage'
                        src={picture2}
                        alt=''
                        onClick={() => {
                          props.brandId?.includes(obj._id)
                            ? props.setBrandId((prev) => {
                                prev = prev?.filter((item) => item !== obj._id);
                                return [...prev];
                              })
                            : props.setBrandId((prev) => {
                                prev?.push(obj._id);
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
                      {props.brandId?.includes(obj._id) ? (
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
    </>
  );
};
export default StoreCompanies;
