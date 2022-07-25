import React from "react";
import Button from "@mui/material/Button";
import { Typography } from "@mui/material";
import JunaidJamshed from "../../assets/Notifications/JunaidJamshed.svg";
import Breakout from "../../assets/Notifications/Breakout.svg";
import JhonsonParks from "../../assets/Notifications/JhonsonParks.svg";
import Shoes from "../../assets/Notifications/Shoes.svg";
import Shirt from "../../assets/Notifications/Shirt.svg";
import Clothes from "../../assets/Notifications/Clothes.svg";

const Notifications = () => {
  return (
    <div className="Notifications_Div">
      <div className="Notifications_Sub_Div">
        <div className="Notifications_Heading">
          <p>Notifications</p>
        </div>
        <div className="Notifications_Sub_Heading">
          <div>
            <Typography>
              <span>Many desktop publishing packages and web page editors</span>
            </Typography>
          </div>
          <div className="Notifications_Button_Div">
            <Button variant="outlined" className="Notifications_Button">
              Mark all as read
            </Button>
          </div>
        </div>
        <div className="Notifications_Line">
          <hr />
        </div>
        <div className="Notifications_cards">
          <div className="Notifications_Cards_Heading">
            <p>Today</p>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img
                  className="Notifications_Card_Image"
                  src={JunaidJamshed}
                  alt="/"
                />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Grand Festive Sale up to 25% off</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img
                  className="Notifications_Card_Image"
                  src={Breakout}
                  alt="/"
                />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Grand Festive Sale up to 25% off</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img
                  className="Notifications_Card_Image"
                  src={JhonsonParks}
                  alt="/"
                />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Grand Festive Sale up to 25% off</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
        </div>
        <div className="Notifications_Line">
          <hr />
        </div>
        <div className="Notifications_cards">
          <div className="Notifications_Cards_Heading">
            <p>Yesterday</p>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img className="Notifications_Card_Image" src={Shoes} alt="/" />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Stylo Shoes Super Summer Sale UP TO 51% OFF</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img className="Notifications_Card_Image" src={Shirt} alt="/" />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Breakout Summer sale! Flat 30%</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
          <div className="Notifications_Cards_Div">
            <div className="Notifications_Cards_Sub_Div">
              <div className="Notifications_Image">
                <img
                  className="Notifications_Card_Image"
                  src={Clothes}
                  alt="/"
                />
              </div>
              <div className="Notifications_Text">
                <Typography>
                  <h4>Sana Safinaz Summer Sale! FLAT 30% OFF</h4>
                  <span>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry
                  </span>
                </Typography>
              </div>
            </div>
            <div className="Notifications_Review">
              <span>Review</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
