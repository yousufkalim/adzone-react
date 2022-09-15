import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { Container } from "@mui/system";
import LoadMore from "../LoadMore";
import storeTrendingTag from "../../../assets/Popular_Store_Cards_Data/storeTrendingTag.svg";
import cardStoreImageA from "../../../assets/Popular_Store_Cards_Data/cardStoreImageA.svg";
import cardStoreHeart from "../../../assets/Popular_Store_Cards_Data/cardStoreHeart.svg";
import FillHeart from "../../../assets/Popular_Store_Cards_Data/fillHeartIcon.svg";
import heartIcon from "../../../assets/Popular_Sales_Cards_Data/Heart.svg";

import cardStoreIconA from "../../../assets/Popular_Store_Cards_Data/cardStoreIconA.svg";
import cardStoreArrow from "../../../assets//Popular_Store_Cards_Data/cardStoreArrow.svg";
import locationStoreIcon from "../../../assets/Popular_Store_Cards_Data/locationStoreIcon.svg";
import { useHistory } from "react-router-dom";
import API from "../../../api";
import { disable } from "workbox-navigation-preload";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

const Popualar_Store_Cards = (props) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  const history = useHistory();
  const Navigtae = (_id) => {
    history.push(`/storedetail/${_id}`);
  };
  const addToFavorite = (_id) => {
    API("put", `/users/Addtofavourite/${user._id}`, { favid: _id }).then(
      (res) => {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
      }
    );
  };
  const removeFromFavorite = (_id) => {
    API("put", `/users/RemoveFavourites/${user._id}`, { favid: _id }).then(
      (res) => {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
      }
    );
  };

  return (
    <div className="Popualar_Store_Cards_Main_Div">
      {props.data?.length > 0 && (
        <Grid container spacing={2} className="Popualar_Stores_Cards_Div">
          {props?.data?.map((obj, index) => {
            return (
<<<<<<< Updated upstream
              <Grid
                item
                sx={12}
                md={3}
                lg={4}
                onClick={() => Navigtae(obj._id)}
              >
                <div className="storeMain">
                  <div className="storeImageMain">
                    <div className="storeImageGradient"></div>
                    <div className="storeImageDiv">
                      <img className="storeImage" src={cardStoreImageA} />
=======
              <Grid item sx={12} md={3} lg={4}>
                <div className='storeMain'>
                  <div className='storeImageMain'>
                    <div className='storeImageGradient'></div>
                    <div className='storeImageDiv'>
                      <img className='storeImage' src={cardStoreImageA} />
>>>>>>> Stashed changes
                      {obj.views > 2 ? (
                        <>
                          <div className="storeTagDiv">
                            <img className="storeTag" src={storeTrendingTag} />
                          </div>
                        </>
                      ) : (
                        ""
                      )}
                      <div className="storeHeartIconDiv">
                        <img
                          className="storeHeartIcon"
                          src={
                            user?.favourites?.brands?.includes(obj._id)
                              ? FillHeart
                              : heartIcon
                          }
                          onClick={() =>
                            user?.favourites?.brands?.includes(obj._id)
                              ? removeFromFavorite(obj._id)
                              : addToFavorite(obj._id)
                          }
                        />
                      </div>
                    </div>
                  </div>
                  <div className="storeCardText">
                    <div className="storeIconDiv">
                      <img className="storeIcon" src={cardStoreIconA} />
                    </div>
                    <div className="storeCardTextDiv">
                      <h1>{obj?.name}</h1>
                      <div className="storeCard_Text_Location_Icon">
                        <img src={locationStoreIcon} />
                        &nbsp;
                        <div className="storeCard_Text_Location_Text">
                          {obj.stores[0].location.area}{" "}
                          {obj.stores[0].location.city}
                        </div>
                      </div>
                    </div>
<<<<<<< Updated upstream
                    <div className="storeArrow">
                      <img className="storeArrowImg" src={cardStoreArrow} />
=======
                    <div className='storeArrow' onClick={() => Navigtae(obj._id)}>
                      <img className='storeArrowImg' src={cardStoreArrow} />
>>>>>>> Stashed changes
                    </div>
                  </div>
                </div>
              </Grid>
            );
          })}
        </Grid>
      )}
      <LoadMore />
    </div>
  );
};
export default Popualar_Store_Cards;
