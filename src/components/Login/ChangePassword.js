import React from "react";
import Grid from "@mui/material/Grid";
import resetFullImage from "../../assets/images/resetFullImage.svg";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ChangePassword from "../../assets/images/changepassword.svg";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <>
      <Grid container spacing={1} className="mainGrid">
        <Grid xs={12} sm={12} md={4.7} sx={{ xs: "none" }}>
          <Link to="/" className="linkDecoration">
            <div className="closeIcon_">
              <CloseRoundedIcon />
            </div>
          </Link>
          <img src={ChangePassword} className="LoginLeftDiv" />
        </Grid>
        <Grid xs={23} sm={12} md={7.3} className="loginRightDiv">
          <div className="closeIcon">
            <CloseRoundedIcon />
          </div>
          <div className="resetPasswordDiv">
            <Typography className="loginTitle">Reset Password</Typography>
            <Typography
              sx={{ fontWeight: "400", fontSize: "14px", color: "#828282" }}
            >
              Set up your new password and login
            </Typography>

            <div style={{ marginTop: "5%", marginBottom: "10%" }}>
              <p className="loginFieldTitle">New Password</p>
              <input
                type="password"
                className="inputField"
                placeholder="Enter new password"
              />

              <p className="loginFieldTitle">Confrim Password</p>
              <input
                type="password"
                className="inputField"
                placeholder="Confirm new password"
              />

              <Button variant="contained" className="LoginButton">
                Change Password
              </Button>
            </div>
          </div>
        </Grid>
        <div>
          <img src={resetFullImage} className="resetFullImage" />
        </div>
      </Grid>
    </>
  );
}
