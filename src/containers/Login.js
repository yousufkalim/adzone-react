import React from 'react';
import Grid from '@mui/material/Grid';
import Loginleftimg from '../assets/images/Loginleftside.svg';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { ReactComponent as GoogleIcon } from '../assets/images/googleIcon.svg';
import { ReactComponent as FacebookIcon } from '../assets/images/facebookIcon.svg';
import Logo from '../assets/images/Logo.svg';
import ConfirmationCodeModal from '../components/Login/confirmationCodeModal';
import ChhangePassword from '../components/Login/ChangePassword';
import ForgotPasswordModal from '../components/Login/ForgotPasswordModal';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import API from '../api';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LoginLeftBg from '../assets/LoginLeftBg.png';

export default function Login() {
  const history = useHistory();
  const [showPassword, setShowPassword] = React.useState(false);
  const [userInfo, setUserInfo] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const [openConfirmationCode, setOpenConfirmationCode] = React.useState(false);
  const [values, setValues] = React.useState({
    password: '',
    showPassword: false
  });
  const [login, setLogin] = React.useState({
    email: '',
    password: ''
  });

  const handleOpen = () => {
    setOpen(true);
  };
  const handleOpenConfirmationModal = () => {
    setOpenConfirmationCode(true);
  };

  const handleChange = (name, value) => {
    setLogin({ ...login, [name]: value });
  };
  const handleLogin = () => {
    API('post', `/auth/login`, login).then(res => {
      setLogin({
        email: '',
        password: ''
      });
      toast.success('Login sucessfull');
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);

      history.push('/');
    });
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
    // setValues({
    //   ...values,
    //   showPassword: !values.showPassword
    // });
  };

  const handleMouseDownPassword = event => {
    event.preventDefault();
  };

  const googleSignEvent = async () => {
    window.location.href = 'http://localhost:5000/api/auth/google-login-callback';
    // await API('get', `/auth/google`).then(res => {});
  };
  const facebookEvent = async () => {
    window.location.href = 'http://localhost:5000/api/auth/facebook-login-callback';
    // await API('get', `/auth/google`).then(res => {});
  };

  return (
    <>
      <motion.div animate={{ y: [-1000, 0] }} transition={{ ease: 'easeOut', duration: 1 }}>
        <Grid container spacing={0} className="mainGrid ">
          <Grid xs={12} sm={12} md={3.8} style={{ objectFit: 'cover' }}>
            <Link to="/" className="linkDecoration">
              <div className="closeIcon_">
                <CloseRoundedIcon />
              </div>
            </Link>
            <div className="LoginleftLogo" style={{ position: 'relative', height: '100%' }}>
              <img src={Loginleftimg} className="LoginLeftDiv" />
              <img src={LoginLeftBg} alt="" className="login_bg" />
            </div>
          </Grid>
          <Grid xs={12} sm={12} md={8.2} className="loginRightDiv">
            <Link to="/" className="linkDecoration">
              <div className="closeIcon">
                <CloseRoundedIcon />
              </div>
            </Link>
            <div className="loginMainDiv">
              <div className="loginDiv" style={{ positon: 'relative' }}>
                <Typography className="loginTitle">Sign in to AdZone!</Typography>
                <div style={{ display: 'flex', marginTop: '3%' }}>
                  <div
                    className="googleButton_"
                    //  onClick={handleOpenConfirmationModal}
                    onClick={() => googleSignEvent()}>
                    <div className="GL_icon" style={{ padding: '1%', width: '14%' }}>
                      <GoogleIcon className="googleIcon" />
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        width: '80%'
                      }}>
                      <p className="googleButtonText" onClick={() => googleSignEvent()}>
                        Sign in with Google
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => facebookEvent()}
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

                <div
                  style={{
                    marginTop: '5%',
                    marginBottom: '10%',
                    position: 'relative',
                    zIndex: '5'
                  }}>
                  <p className="loginFieldTitle">Email</p>
                  <input
                    type="text"
                    className="inputField"
                    placeholder="Enter your email"
                    value={login.email}
                    name="email"
                    onChange={e => handleChange(e.target.name, e.target.value)}
                  />

                  <p className="loginFieldTitle">Password</p>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="inputField"
                      placeholder="Enter your password"
                      name="password"
                      value={login.password}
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
                  <div style={{ display: 'flex', justifyContent: 'flex-end', width: '90%' }}>
                    <p className="forgetPassword" onClick={() => handleOpen()}>
                      Forgot password?
                    </p>
                  </div>
                  <Button variant="contained" className="LoginButton" onClick={handleLogin}>
                    Sign in
                  </Button>
                </div>
                <img src={Logo} className="footerSvg" />
                <div className="footerBottomDiv">
                  <p className="footerText">
                    Dont have an account?
                    <Link to="/signup" className="linkDecoration">
                      <span className="footerSpanText"> Sign Up</span>
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </Grid>
        </Grid>
      </motion.div>
      <ForgotPasswordModal
        open={open}
        setOpen={setOpen}
        setOpenConfirmationCode={setOpenConfirmationCode}
        setUserInfo={setUserInfo}
      />
      <ConfirmationCodeModal
        open={openConfirmationCode}
        userInfo={userInfo}
        setOpenConfirmationCode={setOpenConfirmationCode}
      />
      {/* <ChhangePassword userInfo={userInfo} /> */}
    </>
  );
}
