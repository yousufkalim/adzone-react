import React, { useState } from 'react';
import Grid from '@mui/material/Grid';
import Loginleftimg from '../assets/images/Signupleft.svg';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { ReactComponent as GoogleIcon } from '../assets/images/googleIcon.svg';
import { ReactComponent as FacebookIcon } from '../assets/images/facebookIcon.svg';
import Footersvg from '../assets/images/Waves.svg';
import Logo from '../assets/images/Logo.svg';

import { Link, useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import ReCAPTCHA from 'react-google-recaptcha';
import { motion } from 'framer-motion';

export default function Signup() {
  const history = useHistory();
  const [showPassword, setShowPassword] = React.useState(false);
  const [signUp, setSignUp] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: ''
  });
  const [captcha, setCaptcha] = useState(false);

  const handleSignup = () => {
    if (captcha) {
      API('post', `/users`, signUp).then(res => {
        toast.success('User Created Sucessfully');
        history.push('/login');
        setSignUp({
          first_name: '',
          last_name: '',
          email: '',
          password: ''
        });
      });
    } else {
      toast.error('Please fill CAPTCHA');
    }
  };
  const handleChange = (name, value) => {
    setSignUp({ ...signUp, [name]: value });
  };
  function onChange(value) {
    setCaptcha(value);
  }

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = event => {
    event.preventDefault();
  };

  const googleSignEvent = async () => {
    window.location.href = 'http://localhost:5000/api/auth/google-login-callback';
    // await API('get', `/auth/google`).then(res => {});
  };

  return (
    <>
      {/* <motion.div animate={{ opacity: [0, 1] }} transition={{ ease: "easeOut", duration: 1 }}> */}
      <Grid container spacing={0} className="mainGrid">
        <Grid xs={12} sm={12} md={4}>
          <img src={Loginleftimg} className="LoginLeftDiv" />
        </Grid>
        <Grid xs={23} sm={12} md={8} className="loginRightDiv">
          <Link to="/">
            <div className="closeIcon">
              <CloseRoundedIcon />
            </div>
          </Link>
          <div className="SignupDiv">
            <Typography className="loginTitle">Sign up to AdZone!</Typography>
            <div style={{ display: 'flex', marginTop: '2%' }}>
              <div
                // onClick={handleOpenConfirmationModal}
                className="googleButton_">
                <div className="GL_icon" style={{ padding: '1%', width: '14%' }}>
                  <GoogleIcon className="googleIcon" />
                </div>
                <div
                  style={{
                    textAlign: 'center',
                    width: '80%'
                  }}>
                  <p className="googleButtonText" onClick={() => googleSignEvent()}>
                    Sign up with Google
                  </p>
                </div>
              </div>
              <Button
                variant="contained"
                startIcon={<FacebookIcon className="facebookIcon" />}
                className="facebookButton"
              />
            </div>
            <div style={{ display: 'flex' }}>
              <div className="empty"></div>
              <p className="orDiv">Or</p>
              <div className="empty"></div>
            </div>

            <div className="sign_up_form">
              <p className="loginFieldTitle">First Name</p>
              <input
                type="text"
                className="inputField"
                placeholder="Enter your first name"
                name="first_name"
                value={signUp.first_name}
                onChange={e => handleChange(e.target.name, e.target.value)}
              />
              <p className="loginFieldTitle">Last Name</p>
              <input
                type="text"
                className="inputField"
                placeholder="Enter your last name"
                name="last_name"
                value={signUp.last_name}
                onChange={e => handleChange(e.target.name, e.target.value)}
              />
              <p className="loginFieldTitle">Email</p>
              <input
                type="text"
                className="inputField"
                placeholder="Enter your email "
                name="email"
                value={signUp.email}
                onChange={e => handleChange(e.target.name, e.target.value)}
              />
              <p className="loginFieldTitle">Password</p>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="inputField"
                  placeholder="Enter your Password"
                  name="password"
                  value={signUp.password}
                  onChange={e => handleChange(e.target.name, e.target.value)}
                />
                <IconButton
                  style={{ position: 'absolute', right: '12%', top: '10%' }}
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end">
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </div>

              <div style={{ margin: '20px 0' }}>
                <ReCAPTCHA sitekey="6LenfLYgAAAAAIH4kKJgYIRe94GLxKKCz4tFu1kq" onChange={onChange} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', width: '90%' }}>
                {/* <p className="forgetPassword" onClick={() => handleOpen()}>
                  Forgot password?
                </p> */}
              </div>

              <Button variant="contained" className="LoginButton" onClick={() => handleSignup()}>
                Create Account
              </Button>
            </div>
            <img src={Logo} className="footerSvg" />
          </div>
          <div className="footerBottomDiv">
            <p className="SignupFooterText">
              You have an account?
              <Link to="/login" className="linkDecoration">
                <span className="footerSpanText"> Sign In</span>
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
