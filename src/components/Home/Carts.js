import React from 'react';
import { useHistory } from 'react-router-dom';
import sales from '../../assets/cartimages/sales.svg';
import trending from '../../assets/cartimages/trending.svg';
import Stores from '../../assets/cartimages/Stores.svg';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

function Carts() {
  const history = useHistory();
  const handleSale = () => {
    history.push('/sales');
  };
  const handleStores = () => {
    history.push('/stores');
  };
  const handleTrending = props => {
    history.push('/trendingCard');
  };
  return (
    <div className="carts_Main_Div">
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4} sm={12} onClick={handleSale} sx={{ cursor: 'pointer' }}>
            <Item style={{ boxShadow: 'none' }}>
              <div className="cartSale">
                <div className="saleTextMain">
                  <p className="saleText">Sales</p>
                  <p className="sale_Text_Desc">Enjoy up to 70% off and more</p>
                </div>
                <div className="cartsImage">
                  <img style={{ objectFit: 'cover', height: '100%' }} src={sales} />
                </div>
              </div>
            </Item>
          </Grid>
          <Grid item xs={12} md={4} sm={12}>
            <Item style={{ boxShadow: 'none' }}>
              <div className="cartTrending" onClick={handleTrending}>
                <div className="trendingTextMain">
                  <p className="trendingText">Trending</p>
                  <p className="trending_Text_Desc">Explore the Ads and Stores of users choice</p>
                </div>
                <div className="cartsImage">
                  <img src={trending} style={{ height: '100%' }} />
                </div>
              </div>
            </Item>
          </Grid>
          <Grid item xs={12} md={4} sm={12} onClick={handleStores} sx={{ cursor: 'pointer' }}>
            <Item style={{ boxShadow: 'none' }}>
              <div className="cartMain">
                <div className="cartStore">
                  <div className="storeTextMain">
                    <p className="storeText">Stores</p>
                    <p className="store_Text_Desc">
                      Explore discount sales <br />
                      before next visit!
                    </p>
                  </div>
                  <div className="cartsImage">
                    <img src={Stores} style={{ height: '100%' }} />
                  </div>
                </div>
              </div>
            </Item>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}
export default Carts;
