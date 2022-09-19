import React from "react";
import Stack from "@mui/material/Stack";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import Button from "@mui/material/Button";
import { ReactComponent as Facebook } from "../../assets/facebookIcon.svg";
import { ReactComponent as GoogleIcon } from "../../assets/images/googleIcon.svg";
import Edit from "../../assets/Edit.svg";
import moment from "moment";
import API from "../../api";
import { toast } from "react-toastify";
import { useHistory } from "react-router-dom";

import Profile_Slidebar from "../Common/Profile_Slide_Bar";
const USerProfile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const history = useHistory();

  const [showButton, setShowButton] = React.useState(false);
  const [updateData, setUpdateData] = React.useState({
    name: user.name,
    phone_number: user.phone_number,
    image: user.image,
  });

  const handleChange = (name, value) => {
    setUpdateData({ ...updateData, [name]: value });
  };

  // const handleImageSelect = (event) => {
  //   const image = event.target.les[0];
  //   setUpdateData(image);
  // };

  const deleteUser = async () => {
    API("delete", `/users/${user._id}`).then((res) => {
      toast.success("User deleted successfully");
      localStorage.removeItem("user");
      history.push("/");
    });
  };
  const updateUserData = async () => {
    var formdata = new FormData();
    formdata.append("name", updateData.name);
    formdata.append("phone_number", updateData.phone_number);
    formdata.append("image", updateData.image);

    API("put", `/users/${user._id}`, formdata).then((res) => {
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.reload();
      // setAllCategories(res.data);
    });
  };

  return (
    <>
      {/* -------------Profile Component--------------- */}
      <div className="container-fluid">
        <div className="row Profile_Main_Box">
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3  Profile_SideBar_Coloum">
            {/* -------Profile Side Bar------- */}
            <Profile_Slidebar />
          </div>

          <div className=" col-xl-9  col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
            <div className="ProfileBox container  mt-5 ">
              <div className="row">
                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6   ">
                  {/*-----------User Section--------------  */}
                  <div className="UserProfile">
                    <p className="User_Name  ">
                      {user ? user.name : "John Doe"}
                    </p>
                    <p className="Member">
                      Member Since:{" "}
                      {`${moment(
                        user ? user.createdAt : "No date found"
                      ).format("YYYY")}`}
                    </p>
                  </div>
                </div>
                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6 ">
                  <div className="User_Image_div_Profile">
                    <div className="Profile_img_box  ">
                      <label>
                        <input
                          style={{
                            display: "none",
                            cursor: "none",
                          }}
                          type="file"
                          placeholder="Ref."
                          accept="image/*"
                          name="image"
                          onChange={(e) =>
                            handleChange(e.target.name, e.target.files[0])
                          }
                          onClick={(event) => {
                            event.target.value = null;
                            setShowButton(true);
                          }}
                        />
                        {user.photo ? (
                          <>
                            <img
                              src={`${"https://adzone-api-dev.falconweb.app/"}${
                                user.photo
                              }`}
                              style={{
                                width: "170px",
                                borderRadius: "50%",
                                height: "170px",
                              }}
                            ></img>
                          </>
                        ) : (
                          <AccountCircleOutlinedIcon
                            className="User_Pic "
                            type="file"
                          />
                        )}

                        <img
                          className="UserEdit_icon "
                          src={Edit}
                          type="file"
                        />
                      </label>
                    </div>
                    <p className="Remove_Title mt-3">Remove</p>
                  </div>
                </div>
              </div>
            </div>
            <hr style={{ width: "95%" }} />
            <div className="container Input_width  w-75">
              {/* ----------<form>-------------- */}

              <div class="form-row d-flex justify-content-between mt-4">
                <div class="form-group Form_Group  col-md-6">
                  <label className="Input_Label " for="inputEmail4">
                    First Name
                  </label>
                  <input
                    className="form_Input  "
                    // value={update.name}
                    value={updateData.name}
                    name="name"
                    onClick={() => setShowButton(true)}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                  />
                </div>

                <div class="form-group Form_Group col-md-6">
                  <label className="Input_Label" for="inputPassword4">
                    Last Name
                  </label>
                  <input
                    className="form_Input  "
                    defaultValue={user ? user.name : "No user found"}
                    onClick={() => setShowButton(true)}
                    disabled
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
                    defaultValue={user ? user.email : "No email found"}
                    disabled
                  />
                </div>
                <div class="form-group Form_Group col-md-5">
                  <label className="Input_Label" for="inputPassword4">
                    Phone number
                  </label>
                  <input
                    className="form_Input  "
                    placeholder="Phone"
                    onClick={() => setShowButton(true)}
                    name="phone_number"
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                    value={updateData.phone_number}
                  />
                </div>
              </div>

              {/* </form> */}
            </div>
            {/* -----------------HZ Line--------------- */}
            <hr style={{ width: "95%", marginTop: "5%" }} />

            {/*  */}
            <div className="Linked_Account_Div">
              <div className="Linked_Account_Div_P_Text ">
                <p className=" container Linked_Account_Title mt-5  w-75">
                  Linked Account
                </p>
                <p className=" container Linked_Account_Sub_Title  w-75">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry
                </p>
              </div>
              <div
                className="w-75 d-flex Sign_In_Facebook  border-danger"
                style={{ textAlign: "center", marginLeft: "15%" }}
              >
                <div className="googleButton">
                  <div>
                    <GoogleIcon style={{ width: "90%" }} />
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      width: "80%",
                    }}
                  >
                    <p className="googleButtonText_">Sign in with Google</p>
                  </div>
                </div>
                &nbsp;&nbsp;&nbsp;
                <div className="connectedButtonDiv">
                  <Stack spacing={2} direction="row">
                    <div>
                      <Button variant="outlined" className="Connected_btn">
                        Not Connected
                      </Button>
                    </div>
                  </Stack>
                </div>
              </div>
              <div
                className="w-75 d-flex  Sign_In_Facebook"
                style={{
                  textAlign: "center",
                  marginLeft: "15%",
                }}
              >
                <div className="googleButton">
                  <div>
                    <Facebook style={{ width: "90%" }} />
                  </div>

                  <div
                    style={{
                      textAlign: "center",
                      width: "80%",
                    }}
                  >
                    <p className="googleButtonText_">Sign in with Facebook</p>
                  </div>
                </div>
                &nbsp;&nbsp;&nbsp;
                <div className="connectedButtonDiv">
                  <Stack spacing={2} direction="row">
                    <div className="Connected">
                      <Button variant="outlined" className="Connected_btn">
                        Not Connected
                      </Button>
                    </div>
                  </Stack>
                </div>
              </div>
            </div>
            <hr style={{ width: "95%", marginTop: "5%" }} />
            <div className="Delete_div   ">
              <p className="container Linked_Account_Title_Delete mt-5  w-75">
                Delete Account
              </p>
              <p
                className="Delete"
                onClick={deleteUser}
                style={{ cursor: "pointer" }}
              >
                Delete
              </p>
            </div>
            <p className="container Linked_Account_Text1  w-75">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry
            </p>
            {showButton ? (
              <Button
                className="Save_btn "
                variant="outlined "
                style={{ color: " white", background: "rgba(230, 9, 101, 1)" }}
                onClick={updateUserData}
              >
                Save Changes
              </Button>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default USerProfile;
