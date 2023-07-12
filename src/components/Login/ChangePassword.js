import * as React from 'react';
import Grid from '@mui/material/Grid';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ChangePasswordImg from '../../assets/images/changepassword.svg';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import api from '../../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useLocation, useParams } from 'react-router-dom/cjs/react-router-dom.min';
import { useHistory } from 'react-router-dom';

export default function ChangePassword(props) {
  const location = useLocation();
  const Saveotp = location.state?.otp;
  console.log('otp', Saveotp);

  const params = useParams();

  const { email } = params;

  const history = useHistory();
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const [values, setValues] = React.useState({
    password: '',
    showPassword: false
  });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
    setShowConfirmPassword(false);
    // setValues({
    //   ...values,
    //   showPassword: !values.showPassword
    // });
  };
  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
    setShowPassword(false);
  };
  const handleMouseDownPassword = event => {
    event.preventDefault();
  };

  // console.log('userInfo', props?.userInfo?.data?.user?._id);
  const userId = email;
  console.log('UserId', userId);

  const [newPassword, setNewPassword] = React.useState();
  const [confirmPassword, setConfirmPassword] = React.useState();

  const handleVerifyResetPassword = () => {
    if (newPassword === confirmPassword) {
      api('put', `/auth/changePasswordForgot/${userId}`, {
        otp: Saveotp,
        newPassword: newPassword,
        confirmPassword: confirmPassword
      })
        .then(res => {
          toast.success('password Verified');
          console.log('res', res);
          // props.setOpenConfirmationCode(false);
          history.push('/login');
        })
        .catch(err => {
          // console.log('err', err);
          toast.error('password Verification Error');
        });
    } else {
      toast.error('invalid password');
    }
  };

  return (
    <>
      <Grid container spacing={0} className="mainGrid mainLoginGrid">
        <Grid xs={12} sm={12} md={3.8} style={{ objectFit: 'cover' }}>
          <Link to="/" className="linkDecoration">
            <div className="closeIcon_">
              <CloseRoundedIcon />
            </div>
          </Link>
          <img src={ChangePasswordImg} className="LoginLeftDiv" />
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
                <input
                  onChange={e => setNewPassword(e.target.value)}
                  type={showPassword ? 'text' : 'password'}
                  className="inputField"
                  placeholder="Enter new password"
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

              <p className="loginFieldTitle">Confrim Password</p>
              <div style={{ position: 'relative' }}>
                <input
                  onChange={e => setConfirmPassword(e.target.value)}
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="inputField"
                  placeholder="Confirm new password"
                />
                <IconButton
                  style={{ position: 'absolute', right: '12%', top: '10%' }}
                  aria-label="toggle password visibility"
                  onClick={handleClickShowConfirmPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end">
                  {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </div>
              <Button
                variant="contained"
                className="LoginButton"
                onClick={handleVerifyResetPassword}>
                Change Password
              </Button>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
}
