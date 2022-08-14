import React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import LoadMore from '../LoadMore';
import cardImageA from '../../../assets/Popular_Sales_Cards_Data/cardImageA.svg';
import trendingTag from '../../../assets/Popular_Sales_Cards_Data/trendingTag.svg';
import heartIcon from '../../../assets/Popular_Sales_Cards_Data/Heart.svg';
import locationIconCard from '../../../assets/Popular_Sales_Cards_Data/locationIconCard.svg';
import { useHistory } from 'react-router-dom';

import moment from 'moment';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const Popualar_Sales_Cards = (props) => {
  const history = useHistory();

  const Navigtae = (_id) => {
    history.push(`/adddetails/${_id}`);
  };
  return (
    <div className='Popualar_Sales_Cards_Main_Div'>
      <Grid container spacing={2} className='Popualar_Sales_Cards_Div'>
        {props?.data?.ads?.map((obj, index) => {
          return (
            <Grid item sx={12} md={3} lg={2.4} onClick={() => Navigtae(obj._id)}>
              <div className='salesMain'>
                <div className='cardImageMain'>
                  <div className='cardImageGradient'></div>
                  <div className='cardImageDiv'>
                    <img className='cardImage' src={cardImageA} />
                  </div>
                  <div className='cardImageIcons'>
                    {obj?.views > 3 ? (
                      <>
                        <div className='cardTagDiv'>
                          <img className='cardTag' src={trendingTag} />
                        </div>
                      </>
                    ) : (
                      ''
                    )}
                    <div className='cardHeartIconDiv'>
                      <img className='cardHeartIcon' src={heartIcon} />
                    </div>
                  </div>
                  <div className='discountText'>
                    <div className='discountTextDiv'>
                      <h1>{obj?.sale_description}</h1>
                      <div className='distanceDiv'>
                        <div className='date'>
                          <h2>{`${moment(obj?.sale_date.start_date).format('DD-MMMM')} ${moment(obj?.sale_date.end_date).format(
                            'DD-MMMM'
                          )} `}</h2>
                        </div>
                        <div className='distance'>
                          <img src={obj?.distance} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='cardText'>
                  <div className='cardTextDiv'>
                    <h1>{obj?.brand?.name}</h1>
                    <div className='card_Text_Location_Icon'>
                      <img src={locationIconCard} />
                      &nbsp;
                      <div className='card_Text_Location_Text'>{obj?.brand?.stores?.[0]?.location?.area ?? 'XYZ'}</div>
                      {/* {obj?.brand?.stores?.map((item) => (
                        <div className='card_Text_Location_Text'>
                          <p>{item?.location?.area ?? 'XYZ'}</p>
                        </div>
                      ))} */}
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          );
        })}
      </Grid>
      <LoadMore />
    </div>
  );
};
export default Popualar_Sales_Cards;
