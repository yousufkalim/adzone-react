import React from 'react';
import Grid from '@mui/material/Grid';
import Loginleftimg from '../../assets/images/Loginleftside.svg';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ChangePassword from '../../assets/images/changepassword.svg';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Link } from 'react-router-dom';

// import CircleA from '../../assets/CircleA.svg';

export default function Login() {
  const [values, setValues] = React.useState({
    password: '',
    showPassword: false
  });

  const handleClickShowPassword = () => {
    setValues({
      ...values,
      showPassword: !values.showPassword
    });
  };
  const handleMouseDownPassword = event => {
    event.preventDefault();
  };
  return (
    <>
      <Grid container spacing={0} className="mainGrid">
        <Grid xs={12} sm={12} md={3.8} style={{ objectFit: 'cover' }}>
          <Link to="/" className="linkDecoration">
            <div className="closeIcon_">
              <CloseRoundedIcon />
            </div>
          </Link>
          <img src={ChangePassword} className="LoginLeftDiv" />
        </Grid>
        <Grid xs={12} sm={12} md={8.2} className="loginRightDiv">
          <Link to="/" className="linkDecoration">
            <div className="closeIcon">
              <CloseRoundedIcon />
            </div>
          </Link>
          <div className="resetPasswordDiv">
            <Typography className="loginTitle">Reset Password</Typography>
            <Typography
              className="pass_login_p"
              sx={{ fontWeight: '400', fontSize: '16px', color: '#828282' }}>
              Set up your new password and login
            </Typography>

            <div style={{ marginTop: '2%', marginBottom: '10%' }}>
              <p className="loginFieldTitle">New Password</p>
              <div style={{ position: 'relative' }}>
                <input type="password" className="inputField" placeholder="Enter new password" />
                <IconButton
                  style={{ position: 'absolute', right: '12%', top: '10%' }}
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end">
                  {values.showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </div>

              <p className="loginFieldTitle">Confrim Password</p>
              <div style={{ position: 'relative' }}>
                <input type="password" className="inputField" placeholder="Confirm new password" />
                <IconButton
                  style={{ position: 'absolute', right: '12%', top: '10%' }}
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end">
                  {values.showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </div>
              <Button variant="contained" className="LoginButton">
                Change Password
              </Button>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
}
