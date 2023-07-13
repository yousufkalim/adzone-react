import React, { useState } from 'react';
import IconButton from '@material-ui/core/IconButton';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import Input from '@material-ui/core/Input';
import Button from '@mui/material/Button';
import API from '../../api';
import { toast } from 'react-toastify';
import Profile_Slidebar from '../CommonComponents/Profile_Slide_Bar';
const Profile_Password = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [values, setValues] = React.useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
    showConfirmPassword: false,
    shownewpassword: false,
    showoldpassword: false
  });
  const [showOldPassword, setShowOldPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  // console.log('valuesvalues', values);
  const handleChangePassword = () => {
    API('put', `/auth/password/${user._id}`, {
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
      confirmPassword: values.confirmPassword
    }).then(res => {
      setValues({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
        // showConfirmPassword: false,
        // shownewpassword: false,
        // showoldpassword: false
      });
      toast.success('Password changed sucessfully');
    });
  };

  // const handleClickShowConfirmPassword = value => {

  //   if (value === 'confirmPassword') {
  //     setValues({
  //       // showConfirmPassword: !values?.showConfirmPassword,
  //       // shownewpassword: false,
  //       // showoldpassword: false

  //           });
  //   }
  //   if (value === 'oldPassword') {
  //     setValues({
  //       // showConfirmPassword: false,
  //       // shownewpassword: false,
  //       // showoldpassword: !values?.showoldpassword
  //     });
  //   }
  //   if (value === 'newPassword') {
  //     setValues({
  //       // showConfirmPassword: false,
  //       // shownewpassword: !values?.shownewpassword,
  //       // showoldpassword: false
  //     });
  //   }
  // };

  const handleClickShowOldPassword = () => {
    setShowOldPassword(!showOldPassword);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };
  const handleClickShowNewPassword = () => {
    setShowOldPassword(false);
    setShowNewPassword(!showNewPassword);
    setShowConfirmPassword(false);
  };
  const handleClickShowConfirmPassword = () => {
    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handlePasswordChange = prop => event => {
    setValues({ ...values, [prop]: event.target.value });
  };
  return (
    <>
      <div className="container-fluid ">
        <div className="row Profile_Main_Box">
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3 Profile_SideBar_Coloum ">
            <Profile_Slidebar />
          </div>
          <div className=" col-xl-9 col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
            <div className="container profile_st">
              <div className="profile_ch_pas">
                <p className="Change_Password">Change Password</p>
                <p className="Chanage_Password_P">Enter your new password and login</p>

                {/* <form> */}
                <div class="form-row mt-4 mb-4  w-100">
                  <div class="form-group col-md-6">
                    <label className="Input_Label" for="inputEmail4">
                      Old Password
                    </label>

                    <div className="Password_input_Div">
                      <Input
                        className="form_Input  Form_Input_Password"
                        placeholder="Old Password"
                        type={showOldPassword ? 'text' : 'password'}
                        onChange={handlePasswordChange('oldPassword')}
                        value={values.oldPassword}
                        endAdornment={
                          <IconButton onClick={() => handleClickShowOldPassword('oldPassword')}>
                            {showOldPassword ? <Visibility /> : <VisibilityOff />}
                          </IconButton>
                        }
                      />
                    </div>
                  </div>
                  <div class="form-group col-md-6 mt-3">
                    <label className="Input_Label" for="inputPassword4">
                      New Password
                    </label>
                    <div className="Password_input_Div">
                      <Input
                        className="form_Input  Form_Input_Password"
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder="New Password"
                        onChange={handlePasswordChange('newPassword')}
                        value={values.newPassword}
                        endAdornment={
                          <IconButton onClick={() => handleClickShowNewPassword('newPassword')}>
                            {showNewPassword ? <Visibility /> : <VisibilityOff />}
                          </IconButton>
                        }
                      />
                    </div>
                  </div>
                  <div class="form-group col-md-6 mt-3">
                    <label className="Input_Label" for="inputPassword4">
                      Confirm Password
                    </label>
                    <div className="Password_input_Div">
                      <Input
                        className="form_Input  Form_Input_Password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        onChange={handlePasswordChange('confirmPassword')}
                        placeholder="Confirm Password"
                        value={values.confirmPassword}
                        endAdornment={
                          <IconButton
                            onClick={() => handleClickShowConfirmPassword('confirmPassword')}>
                            {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                          </IconButton>
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button
                  className="Save_btn_in_Password"
                  variant=" "
                  style={{ color: ' white', background: 'rgba(230, 9, 101, 1)' }}
                  onClick={handleChangePassword}>
                  Change
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile_Password;
