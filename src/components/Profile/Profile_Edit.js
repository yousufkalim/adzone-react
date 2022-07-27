import React from 'react'
import Stack from '@mui/material/Stack';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import Button from "@mui/material/Button";
import { ReactComponent as Facebook } from "../../assets/facebookIcon.svg"
import { ReactComponent as GoogleIcon } from "../../assets/images/googleIcon.svg";
import Edit from "../../assets/Edit.svg"
import Profile_Slidebar from '../Common/Profile/Profile_Slide_Bar';
const Profile_Edit = () => {
    return (
        <>
            <div className="container-fluid  ">

                <div className="row   ">

                    <div className='col-xl-3 col-lg-3  col-md-3 col-sm-3 col-3 '>

                        <Profile_Slidebar />

                    </div>

                    <div className=" col-xl-9  col-lg-9 col-md-9 col-sm-9 col-9">
                        <div className="ProfileBox container mt-5">
                            <div className="row">
                                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6   ">
                                    <div className="User ">
                                        <p className='User_Name '>Elisha Lazar  </p>
                                        <p className="Member">Member Since: 2021</p>
                                    </div>
                                </div>
                                <div className="col-12 col-ms-6 col-md-6 col-xl-6 col-lg-6  ">
                                    <div className="User_Image">
                                        <div className='ProfileImg '>
                                            < AccountCircleOutlinedIcon className="User_Pic " />
                                            <img className='UserEdit ' src={Edit} />
                                        </div>
                                        <p className='Remove mt-3 '>Remove</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <hr style={{ width: '95%' }} />
                        <div className="container   w-75">

                            {/* <form> */}
                            <div class="form-row d-flex justify-content-between mt-4 ">
                                <div class="form-group col-md-6 ">
                                    <label className='First_Name' for="inputEmail4">First Name</label>
                                    <div>
                                        <input type="text" className="form_Input Form_Input" id="inputEmail4" placeholder="  First Name" />
                                    </div>
                                </div>
                                <div class="form-group col-md-6">
                                    <label className='First_Name' for="inputPassword4">Last Name</label>
                                    <div>
                                        <input type="text" className="form_Input Form_Input" id="inputPassword4" placeholder="  Last Name" />
                                    </div>
                                </div>
                            </div>



                            <div class="form-row d-flex justify-content-between mt-4">
                                <div class="form-group col-md-5">
                                    <label className='First_Name' for="inputEmail4">Email</label>
                                    <div>
                                        <input type="email" className="form_Input Form_Input" id="inputEmail4" placeholder="  Email" />
                                    </div>
                                </div>
                                <div class="form-group col-md-5">
                                    <label className='First_Name' for="inputPassword4">Phone number</label>
                                    <div>
                                        <input type="number" className="form_Input Form_Input" id="inputPassword4" placeholder="  Phone number" />
                                    </div>
                                </div>
                            </div>



                            {/* </form> */}

                        </div>

                        <hr style={{ width: '95%', marginTop: '5%' }} />


                        <div className="abcde ">
                            <p className=' container Linked_Account mt-5  w-75'>Linked Account</p>
                            <p className=' container Linked_Account_Text  w-75'>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
                        </div>
                        <div className="w-75 d-flex Sign_In_Facebook " style={{ textAlign: 'center', marginLeft: '15%' }}>

                            <Button
                                variant="contained"
                                startIcon={<GoogleIcon className="googleIcon" />}
                                className="googleButton mt-3 "

                            >
                                <p className='Google_Facebook_text'>Sign in with Google</p>
                            </Button>
                            <Stack spacing={2} direction="row">

                                <div className="Connected ">
                                    <Button variant="outlined" className="Connected " >Connected</Button>
                                </div>
                            </Stack>
                        </div>




                        <div className="w-75 Sign_In_Facebook d-flex  " style={{ textAlign: 'center', marginLeft: '15%' }}>
                            <Button
                                variant="contained"
                                startIcon={<Facebook className="googleIcon" />}
                                className="googleButton mt-3 "

                            >
                                <p className='Google_Facebook_text ' >Sign in with Facebook</p>
                            </Button>
                            <Stack spacing={2} direction="row">

                                <div className="Connected ">
                                    <Button variant="outlined" className="Connected " >Connected</Button>
                                </div>
                            </Stack>


                        </div>
                        <hr style={{ width: '95%', marginTop: '5%' }} />
                        <div className="Delete_div  -danger  ">
                            <p className='container  Linked_Account_Delete mt-5  w-75'>Delete Account</p>
                            <p className='Delete '>Delete</p>
                        </div>

                        <p className=' container Linked_Account_Text1   w-75'>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
                        <Button className='Save_btn ' variant="outlined " style={{ color: ' white', background: "rgba(230, 9, 101, 1)", height: '4.5vh' }}>Save Changes</Button>
                    </div>

                </div>

            </div>


        </>
    )
}

export default Profile_Edit;