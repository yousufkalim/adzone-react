import React from 'react';
import Popular_Sales_Home_Data from './Popular_Sales_Home_Data';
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
  const checkFunctionSales=(data)=>{
    if(window.location.pathname=="/summersales"){
      return Popular_Sales_Home_Data
    }
    else if(window.location.pathname=="/favoritesales"){
      return Popular_Sales_Home_Data.slice(0,15)
    }
    else
    {
      return Popular_Sales_Home_Data.slice(0,10)
    }
  }

const Popualar_Sales_Home = (props) => {
  return (
    <Container>
    <Grid container spacing={2} >
            {checkFunctionSales(Popular_Sales_Home_Data).map((obj, index) => (
    <Grid item sx={12} md={2.4} lg={2.4}>
      <div className='salesMain'>
        <div className='cardImageMain'>
        <div className='cardImageGradient'>
              </div>
              <div className='cardImageDiv'>
                <img className='cardImage' src={obj.cardImage} />
              </div>
              <div className='cardImageIcons'>
                <div className='cardTagDiv'>
                <img className='cardTag' src={obj.trendingTag} />
                </div>
                <div className='cardHeartIconDiv'>
                    <img className="cardHeartIcon" src={obj.heartIcon} />
                </div>
              </div>
              <div className='discountText'>
                <div className='discountTextDiv'>
                    <h1>{obj.discount}</h1>
                    <div className='distanceDiv'>
                      <div className='date'>
                    <h2>{obj.cardDate}</h2>
                    </div>
                      <div className='distance'>
                      <img src={obj.distance} />
                      </div>
                    </div>
                </div>
              </div>
              
              </div>
              <div className='cardText'>
                <div className='cardTextDiv'>
                <h1>{obj.description}</h1>
                <div className='card_Text_Location_Icon'>
                    <img src={obj.locationIconCard} />&nbsp;
                    <div className='card_Text_Location_Text'>
                       {obj.locationCard}
                    </div>
                </div>
                </div>
              </div>
              </div>
              </Grid>
              
            ))}
      </Grid>
      <div className='load_More_Header' style={{textAlign:'center', paddingTop:'4%'}}>
                <LoopIcon className='load_More_Header_Icon' />&nbsp;&nbsp;
                <a href='#'>Load More</a>
                </div>
      </Container>
  );
};
export default Popualar_Sales_Home;