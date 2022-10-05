import React from 'react';
import Grid from '@mui/material/Grid';
import Loginleftimg from '../../assets/images/Loginleftside.svg';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ChangePassword from '../../assets/images/changepassword.svg';
// import CircleA from '../../assets/CircleA.svg';

export default function Login() {
  return (
    <>
      <Grid container spacing={1}>
        <Grid md={4} sx={{ xs: 'none' }}>
          <img src={ChangePassword} className="LoginLeftDiv" />
        </Grid>
        <Grid xs={23} sm={12} md={8} className="loginRightDiv">
          <div className="closeIcon">
            <CloseRoundedIcon />
            {/* <img src={CircleA} alt="" /> */}
          </div>
          <div className="resetPasswordDiv">
            <Typography className="loginTitle">Reset Password</Typography>
            <Typography sx={{ fontWeight: '400', fontSize: '14px', color: '#828282' }}>
              Set up your new password and login
            </Typography>

            <div style={{ marginTop: '2%', marginBottom: '10%' }}>
              <p className="loginFieldTitle">New Password</p>
              <input type="password" className="inputField" placeholder="Enter new password" />

              <p className="loginFieldTitle">Confrim Password</p>
              <input type="password" className="inputField" placeholder="Confirm new password" />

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
