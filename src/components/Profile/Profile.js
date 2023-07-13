/* eslint-disable jsx-a11y/alt-text */
import React, { useState } from 'react';
import Stack from '@mui/material/Stack';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import Button from '@mui/material/Button';
import { ReactComponent as Facebook } from '../../assets/facebookIcon.svg';
import { ReactComponent as GoogleIcon } from '../../assets/images/googleIcon.svg';
import Edit from '../../assets/Edit.svg';
import moment from 'moment';
import API from '../../api';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';
import { mediaUrl } from '../../config';

import Profile_Slidebar from '../CommonComponents/Profile_Slide_Bar';
const USerProfile = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const history = useHistory();

  const [showButton, setShowButton] = useState(false);
  const [updateData, setUpdateData] = useState({
    fname: user.first_name,
    lname: user.last_name,
    phone_number: user.phone_number,
    image: user.photo
  });
  console.log('updateData.image', updateData);
  const [updateImage, setUpdateImage] = useState(false);

  const handleChange = (name, value) => {
    setUpdateData({ ...updateData, [name]: value });
  };
  const deleteUser = async () => {
    // API('delete', `/users/${user._id}`).then(res => {
    //   toast.success('User deleted successfully');
    //   localStorage.removeItem('user');
    //   history.push('/');
    // });
    // Display an alert before deleting the user
    const confirmDelete = window.confirm('Are you sure you want to delete your account?');

    if (confirmDelete) {
      // User confirmed the deletion
      API('delete', `/users/${user._id}`).then(res => {
        toast.success('User deleted successfully');
        localStorage.removeItem('user');
        history.push('/');
      });
    }
  };
  const updateUserData = async () => {
    var formdata = new FormData();
    formdata.append('first_name', updateData.fname);
    formdata.append('last_name', updateData.lname);
    formdata.append('phone_number', updateData.phone_number);
    formdata.append('image', updateData.image);

    API('put', `/users/${user._id}`, formdata).then(res => {
      console.log('res', res?.data?.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      window.location.reload();
      // setAllCategories(res.data);
    });
  };

  const removeImgEvent = event => {
    event.target.value = null;
    setUpdateImage(true);

    setUpdateData({ ...updateData, image: '' });
    setShowButton(true);
  };

  return (
    <>
      <div className="container-fluid profile_setting_menu">
        <div className="row Profile_Main_Box">
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3  Profile_SideBar_Coloum">
            <Profile_Slidebar />
          </div>

          <div className=" col-xl-9  col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
            <div className="ProfileBox container mt-5">
              <div className="row">
                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6">
                  <div className="User">
                    <p className="User_Name">
                      {user ? user.first_name + ' ' + user.last_name : 'John Doe'}
                    </p>
                    <p className="Member">
                      Member Since:
                      {`${moment(user ? user.createdAt : 'No date found').format('YYYY')}`}
                    </p>
                  </div>
                </div>
                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6 ">
                  <div className="User_Image_div">
                    <div className="Profile_img_box">
                      <label>
                        <input
                          style={{
                            display: 'none',
                            cursor: 'none'
                          }}
                          type="file"
                          placeholder="Ref."
                          accept="image/*"
                          name="image"
                          onChange={e => {
                            setUpdateImage(true);
                            handleChange(e.target.name, e.target.files[0]);
                          }}
                          onClick={event => {
                            setShowButton(true);
                          }}
                        />
                        {updateData?.image ? (
                          <>
                            <img
                              className="prfl_img"
                              src={
                                updateImage
                                  ? URL.createObjectURL(updateData?.image)
                                  : `${mediaUrl}${user.photo}`
                              }
                              style={{
                                width: '189px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                height: '189px'
                              }}
                            />
                          </>
                        ) : (
                          <AccountCircleOutlinedIcon className="User_Pic" type="file" />
                        )}

                        <img className="UserEdit_icon" src={Edit} type="file" />
                      </label>
                      <p className="Remove_Title mt-1" onClick={removeImgEvent}>
                        Remove
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <hr style={{ width: '95%' }} />
            <div className=" Input_width ">
              {/* ----------<form>-------------- */}

              <div class="form-row d-flex justify-content-between mt-4">
                <div class="form-group Form_Group col-md-6">
                  <label className="Input_Label " for="inputEmail4">
                    First Name
                  </label>
                  <input
                    className="form_Input"
                    // value={update.name}
                    value={updateData?.fname}
                    name="fname"
                    onClick={() => setShowButton(true)}
                    onChange={e => handleChange(e.target.name, e.target.value)}
                  />
                </div>

                <div class="form-group Form_Group col-md-6">
                  <label className="Input_Label" for="inputPassword4">
                    Last Name
                  </label>
                  <input
                    name="lname"
                    value={updateData.lname}
                    className="form_Input  "
                    defaultValue={user ? user.name : 'No user found'}
                    onClick={() => setShowButton(true)}
                    onChange={e => handleChange(e.target.name, e.target.value)}
                  />
                </div>
              </div>

              <div class="form-row d-flex justify-content-between">
                <div class="form-group Form_Group col-md-5 ">
                  <label className="Input_Label" for="inputEmail4">
                    Email
                  </label>
                  <input
                    className="form_Input  "
                    defaultValue={user ? user.email : 'No email found'}
                    disabled
                  />
                </div>
                <div class="form-group Form_Group col-md-5">
                  <label className="Input_Label" for="inputPassword4">
                    Phone number
                  </label>
                  <input
                    className="form_Input"
                    placeholder="Phone"
                    onClick={() => setShowButton(true)}
                    name="phone_number"
                    onChange={e => handleChange(e.target.name, e.target.value)}
                    value={updateData.phone_number}
                  />
                </div>
              </div>
            </div>
            <hr className="Linked_Account_Line" style={{ width: '95%' }} />
            <div className="Linked_Account_Div">
              <div className="Linked_Account_Div_P_Text ">
                <p className=" container Linked_Account_Title">Linked Account</p>
                <p className=" container Linked_Account_Sub_Title">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry
                </p>
              </div>
              <div className=" d-flex Sign_In_Facebook">
                <div className="googleButton">
                  <div style={{ padding: '1%' }}>
                    <GoogleIcon style={{ width: '80%' }} />
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      width: '80%'
                    }}>
                    <p className="googleButtonText_">Sign in with Google</p>
                  </div>
                </div>
                <Stack spacing={2} direction="row">
                  <div>
                    <Button variant="outlined" className="Connected_btn">
                      {user.google_connected === false ? 'Not connected' : 'Connected'}
                    </Button>
                  </div>
                </Stack>
              </div>

              <div className=" d-flex  Sign_In_Facebook">
                <div className="googleButton">
                  <div style={{ padding: '1%' }}>
                    <Facebook style={{ width: '80%' }} />
                  </div>

                  <div
                    style={{
                      textAlign: 'center',
                      width: '80%'
                    }}>
                    <p className="googleButtonText_">Sign in with Facebook</p>
                  </div>
                </div>
                <Stack spacing={2} direction="row">
                  <div className="Connected ">
                    <Button variant="outlined" className="Connected_btn ">
                      {user.facebook_connected === false ? 'Not connected' : 'Connected'}
                    </Button>
                  </div>
                </Stack>
              </div>
            </div>
            <hr style={{ width: '95%' }} />
            <div className="Delete_div">
              <p className="container Linked_Account_Title_Delete">Delete Account</p>
              <p className="Delete" onClick={deleteUser} style={{ cursor: 'pointer' }}>
                Delete
              </p>
            </div>
            <p className="container Linked_Account_Text1">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry
            </p>
            {showButton ? (
              <div className="profile_changes_div">
                <Button
                  className="Save_btn "
                  variant="outlined "
                  style={{ color: ' white', background: 'rgba(230, 9, 101, 1)' }}
                  onClick={updateUserData}>
                  Save Changes
                </Button>
              </div>
            ) : (
              ''
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default USerProfile;
