import React from "react";
import Grid from "@mui/material/Grid";
import Loginleftimg from "../assets/images/Signupleft.svg";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ReactComponent as GoogleIcon } from "../assets/images/googleIcon.svg";
import { ReactComponent as FacebookIcon } from "../assets/images/facebookIcon.svg";
import Footersvg from "../assets/images/Waves.svg";
import { Link } from "react-router-dom";

import ReCAPTCHA from "react-google-recaptcha";
import { motion } from "framer-motion";

export default function Signup() {
  function onChange(value) {
    console.log("Captcha value:", value);
  }
  return (
    <>
      {/* <motion.div animate={{ opacity: [0, 1] }} transition={{ ease: "easeOut", duration: 1 }}> */}
      <Grid container spacing={1}>
        <Grid md={4} sx={{ xs: "none" }}>
          <img src={Loginleftimg} className="LoginLeftDiv" />
        </Grid>
        <Grid xs={23} sm={12} md={8} className="loginRightDiv">
          <Link to="/">
            <div className="closeIcon">
              <CloseRoundedIcon />
            </div>
          </Link>
          <div className="SignupDiv">
            <Typography className="loginTitle">Sign in to AdZone!</Typography>
            <div style={{ display: "flex", marginTop: "3%" }}>
              <Button variant="contained" startIcon={<GoogleIcon className="googleIcon" />} className="googleButton">
                <p>Sign up with Google</p>
              </Button>
              <Button variant="contained" startIcon={<FacebookIcon className="facebookIcon" />} className="facebookButton" />
            </div>
            <div style={{ display: "flex" }}>
              <div className="empty"></div>
              <p className="orDiv">Or</p>
              <div className="empty"></div>
            </div>

            <div style={{ marginTop: "5%" }}>
              <p className="loginFieldTitle">Name</p>
              <input type="text" className="inputField" placeholder="Enter your name" />
              <p className="loginFieldTitle">Email</p>
              <input type="text" className="inputField" placeholder="Enter your email " />
              <p className="loginFieldTitle">Password</p>
              <input type="password" className="inputField" placeholder="Enter your name" />
              <div style={{ display: "flex", justifyContent: "flex-end", width: "90%" }}>
                {/* <p className="forgetPassword" onClick={() => handleOpen()}>
                  Forgot password?
                </p> */}
              </div>
              <ReCAPTCHA sitekey="6LenfLYgAAAAAIH4kKJgYIRe94GLxKKCz4tFu1kq" onChange={onChange} />

              <Button variant="contained" className="LoginButton">
                Create Account
              </Button>
            </div>
          </div>
          <div>
            <p className="SignupFooterText">
              You have an account?
              <Link to="/login" className="linkDecoration">
                <span className="footerSpanText">Sign In</span>
              </Link>
            </p>
            {/* <img src={Footersvg} className="footerSvg" /> */}
          </div>
          {/* <img src={Logo}></img> */}
        </Grid>
      </Grid>
      {/* </motion.div> */}
    </>
  );
}
