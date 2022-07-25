import React from 'react'
import { useState } from "react";

import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import Button from "@mui/material/Button";

import Profile_Slidebar from '../Common/Profile/Profile_Slide_Bar';
const Profile_Password = () => {
    const [passwordshow, setPasswordShown] = useState(false)
    const togglePassword = () => {
        setPasswordShown(!passwordshow);
    }
    return (
        <>
            <div className="container-fluid  -danger ">

                <div className="row  -danger ">

                    <div className='col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3  -danger '>
                        <Profile_Slidebar />

                    </div>

                    <div className=" col-xl-9 col-lg-9 col-md-9 col-sm-9 col-9 ">

                        <div className="container  -danger  w-75 ">
                            <p className='Change_Password'>Change Password</p>
                            <p className='Chanage_Password_P'>Enter your new password and login</p>

                            {/* <form> */}
                            <div class="form-row mt-4  w-100">
                                <div class="form-group col-md-6  ">
                                    <label for="inputEmail4">Old Password</label>
                                    <div className='password_input   '>


                                        <input type={passwordshow ? "text" : "password"} className="form_Input  Form_Input_Password " id="inputEmail4" placeholder="  Old Password" />
                                        <VisibilityOffIcon className="Eye_Icon" onClick={togglePassword} />
                                    </div>
                                </div>
                                <div class="form-group col-md-6 mt-3">
                                    <label for="inputPassword4">New Password</label>
                                    <div className='password_input'>
                                        <input type={passwordshow ? "text" : "password"} className="form_Input  Form_Input_Password" id="inputPassword4" placeholder="  New Password" />
                                        <VisibilityOffIcon className="Eye_Icon" onClick={togglePassword} />

                                    </div>
                                </div>
                                <div class="form-group col-md-6 mt-3">
                                    <label for="inputPassword4">Password</label>
                                    <div className='password_input'>
                                        <input type={passwordshow ? "text" : "password"} className="form_Input  Form_Input_Password" id="inputPassword4" placeholder="  New Password" />
                                        <VisibilityOffIcon className="Eye_Icon" onClick={togglePassword} />

                                    </div>
                                </div>
                            </div>

                            <Button className='Save_btn_in_Password' variant="outlined " style={{ color: ' white', background: "rgba(230, 9, 101, 1)", height: '4.5vh' }}>Change</Button>






                        </div>

                    </div>

                </div>


            </div>


        </>
    )
}

export default Profile_Password;