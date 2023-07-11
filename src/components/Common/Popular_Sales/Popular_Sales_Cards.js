import React, { useEffect, useState } from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import LoadMore from '../LoadMore';
import trendingTag from '../../../assets/Popular_Sales_Cards_Data/trendingTag.svg';
import heartIcon from '../../../assets/Popular_Sales_Cards_Data/Heart.svg';
import locationIconCard from '../../../assets/Popular_Sales_Cards_Data/locationIconCard.svg';
import FillHeart from '../../../assets/Popular_Store_Cards_Data/fillHeartIcon.svg';
import picture from '../../../assets/chooseInterest/Picture.svg';

import Drawer from '@mui/material/Drawer';
import { useHistory } from 'react-router-dom';
import { mediaUrl } from '../../../config';

import API from '../../../api';

import moment from 'moment';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

const Popualar_Sales_Cards = props => {
  const [state, setState] = React.useState({});
  const [loadMore, setLoadMore] = useState(false);
  const [ads, setAds] = useState([]);
  const [lat, setLat] = useState();
  const [long, setLong] = useState();

  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const history = useHistory();
  console.log('mediaUrl--', mediaUrl + ads[0]?.picture);
  console.log('mediaUrl-- ads', ads);

  useEffect(() => {
    if (props?.data?.ads?.length) {
      if (!loadMore) {
        const data = props?.data?.ads?.filter((item, index) => index < 10);
        setAds(data);
      } else {
        setAds(props?.data?.ads);
      }
    }
  }, [loadMore, props?.data?.ads]);

  const toggleDrawer = (anchor, open) => event => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const addToFavorite = _id => {
    API('put', `/users/Addtofavourite/${user._id}`, { favid: _id }).then(res => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    });
  };
  const removeFromFavorite = _id => {
    API('put', `/users/RemoveFavourites/${user._id}`, { favid: _id }).then(res => {
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    });
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(postion => {
      setLat(postion.coords.latitude);
      setLong(postion.coords.longitude);
    });
  }, []);

  const newLocation = async _id => {
    await API('get', `/stores/getOneStore?lat=${lat}&lng=${long}&brand=${_id}`)
      .then(res => {
        console.log(res, 'gerResponse');
        props.setDistance(res?.data?.resp);
        console.log(res?.data?.resp, 'res?.data?.resp');
      })
      .catch(err => {
        console.log(err);
      });
  };

  const handleDistance = item => {
    console.log('brand id is', item?.brand?._id);
    newLocation(item?.brand?._id);
  };

  return (
    <div
      className={`Popualar_Sales_Cards_Main_Div ${
        history?.location?.pathname.includes('/favoritesales') && 'storMargin'
      }`}>
      <Grid container spacing={2} className="Popualar_Sales_Cards_Div">
        {ads?.map(obj => {
          return (
            <Grid
              item
              sx={12}
              md={3}
              lg={2.4}
              onClick={e => {
                handleDistance(obj);
                if (props?.handleNavigate) {
                  props?.handleNavigate(obj._id);
                }
                if (props?.getAddDetailById) {
                  props?.getAddDetailById(obj);
                }
              }}
              className="gridddd">
              <div className="salesMain">
                <div className="cardImageMain">
                  <div className="cardImageGradient"></div>
                  <div className="cardImageDiv">
                    <img
                      // src={mediaUrl + obj?.picture}
                      src={obj?.picture ? mediaUrl + obj?.picture : picture}
                      alt="ads"
                    />
                  </div>
                  <div className="cardImageIcons">
                    {obj?.views > 3 ? (
                      <>
                        <div className="cardTagDiv">
                          <img className="cardTag" src={trendingTag} />
                        </div>
                      </>
                    ) : (
                      <></>
                    )}
                    <div className="cardHeartIconDiv">
                      <img
                        className="cardHeartIcon"
                        src={user?.favourites?.ads?.includes(obj?._id) ? FillHeart : heartIcon}
                        onClick={e => {
                          e.stopPropagation();
                          user?.favourites?.ads?.includes(obj?._id)
                            ? removeFromFavorite(obj?._id)
                            : addToFavorite(obj?._id);
                        }}
                      />
                    </div>
                  </div>
                  <div className="discountText">
                    <div className="discountTextDiv">
                      <h1>{obj?.sale_description}</h1>
                      <div className="distanceDiv">
                        <div className="date">
                          <h2>
                            {`${moment(obj?.sale_date?.start_date).format('DD')}- ${moment(
                              obj?.sale_date?.end_date
                            ).format('DD MMMM')} `}
                          </h2>
                        </div>
                        <div className="distance">
                          <img src={obj?.distance} alt="distance" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="cardText">
                  <div className="cardTextDiv">
                    <h1>{obj?.brand?.name}</h1>
                    <div className="card_Text_Location_Icon">
                      <img src={locationIconCard} />
                      &nbsp;
                      <div className="card_Text_Location_Text">
                        {obj?.brand?.stores?.[0]?.location?.area ?? 'XYZ'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          );
        })}
      </Grid>
      <Drawer anchor={'K'} open={state['K']} onClose={toggleDrawer('K', false)}></Drawer>
      {!loadMore && props?.data?.ads?.length > 10 && <LoadMore setLoadMore={setLoadMore} />}
    </div>
  );
};
export default Popualar_Sales_Cards;
