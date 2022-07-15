import React from 'react';
import Popular_Store_Home_Data from './Popular_Store_Home_Data';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { Container } from '@mui/system';
import LoopIcon from '@mui/icons-material/Loop';


const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));
  const checkFunctionStore=(data)=>{
    if(window.location.pathname=="/favoritestores"){
      return Popular_Store_Home_Data
    }
    else
    {
      return Popular_Store_Home_Data.slice(0,6)
    }
  }

const Popualar_Store_Home = (props) => {
  return (
    <Container>
    <Grid container spacing={2} >
            {checkFunctionStore(Popular_Store_Home_Data).map((obj, index) => (
    <Grid item sx={12} md={4} lg={4}>
        <div className='storeMain'>
        <div className='storeImageMain'>
        <div className='storeImageGradient'>
              </div>
              <div className='storeImageDiv'>
                <img className='storeImage' src={obj.storeImage} />
              </div>
              <div className='storeImageIcons'>
                <div className='storeTagDiv'>
                <img className='storeTag' src={obj.storeTrendingTag} />
                </div>
                <div className='storeHeartIconDiv'>
                    <img className="storeHeartIcon" src={obj.cardStoreHeart} />
                </div>
              </div>
              </div>
              <div className='storeCardText'>
                <div className='storeIconDiv'>
                    <img className='storeIcon' src={obj.cardStoreIcon} />
                </div>
                <div className='storeCardTextDiv'>
                <h1>{obj.storeDescription}</h1>
                <div className='storeCard_Text_Location_Icon'>
                    <img src={obj.locationStoreIcon} />&nbsp;
                    <div className='storeCard_Text_Location_Text'>
                       {obj.storelocation}
                    </div>
                </div>
                </div>
                <div className='storeArrow'>
                    <img className='storeArrowImg' src={obj.cardStoreArrow} />
                </div>
              </div>
              </div>
              </Grid>
            ))}
      </Grid>
      <div className='load_More_Store' style={{textAlign:'center', paddingTop:'4%'}}>
                    <LoopIcon className='load_More_Store_Icon' />&nbsp;&nbsp;
                    <a href='#'>Load More</a>
                </div>
      </Container>
  );
};
export default Popualar_Store_Home;