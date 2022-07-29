import React from 'react'
import IconButton from "@material-ui/core/IconButton";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import Input from "@material-ui/core/Input";
import Button from "@mui/material/Button";

import Profile_Slidebar from '../Common/Profile/Profile_Slide_Bar';
const Profile_Password = () => {
    const [values, setValues] = React.useState({
        oldpassword: "",
        newpassword: "",
        password: "",
        showPassword: false,
        shownewpassword: false,
        showoldpassword: false
    });


    const handleClickShowPassword = (value) => {
        if (value == 'password') {
            setValues({
                showPassword: !values?.showPassword,
                shownewpassword: false,
                showoldpassword: false
            })
        }
        if (value == 'oldpassword') {
            setValues({
                showPassword: false,
                shownewpassword: false,
                showoldpassword: !values?.showoldpassword
            })
        }
        if (value == 'newpassword') {
            setValues({
                showPassword: false,
                shownewpassword: !values?.shownewpassword,
                showoldpassword: false
            })
        }
    };


    const handlePasswordChange = (prop) => (event) => {
        setValues({ ...values, [prop]: event.target.value });
    };
    console.log(values);
    return (
        <>
            <div className="container-fluid ">

                <div className="row Profile_Main_Box">

                    <div className='col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3 Profile_SideBar_Coloum '>
                        <Profile_Slidebar />

                    </div>

                    <div className=" col-xl-9 col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">

                        <div className="container  w-75 ">
                            <p className='Change_Password'>Change Password</p>
                            <p className='Chanage_Password_P'>Enter your new password and login</p>

                            {/* <form> */}
                            <div class="form-row mt-4  w-100">
                                <div class="form-group col-md-6  ">
                                    <label className='Input_Label ' for="inputEmail4">Old Password</label>


                                    <div className='Password_input_Div'>
                                        <Input className="form_Input  Form_Input_Password"
                                            placeholder='Old Password'
                                            type={values.showoldpassword ? "text" : "password"}
                                            onChange={handlePasswordChange("oldpassword")}
                                            value={values.oldpassword}
                                            endAdornment={

                                                <IconButton
                                                    onClick={() => handleClickShowPassword('oldpassword')}

                                                >
                                                    {values.showoldpassword ? <Visibility /> : <VisibilityOff />}
                                                </IconButton>

                                            }
                                        />
                                    </div>
                                </div>
                                <div class="form-group col-md-6 mt-3">
                                    <label className='Input_Label' for="inputPassword4">New Password</label>
                                    <div className='Password_input_Div '>
                                        <Input className="form_Input  Form_Input_Password"
                                            type={values.shownewpassword ? "text" : "password"
                                            }
                                            placeholder='New Password'
                                            onChange={handlePasswordChange("newpassword")}
                                            value={values.newpassword}
                                            endAdornment={

                                                <IconButton
                                                    onClick={() => handleClickShowPassword('newpassword')}
                                                >
                                                    {values.shownewpassword ? <Visibility /> : <VisibilityOff />}
                                                </IconButton>

                                            }
                                        />
                                    </div>
                                </div>
                                <div class="form-group col-md-6 mt-3">
                                    <label className='Input_Label' for="inputPassword4">Password</label>
                                    <div className='Password_input_Div'>

                                        <Input className="form_Input  Form_Input_Password"
                                            type={values.showPassword ? "text" : "password"}
                                            onChange={handlePasswordChange("password")}
                                            placeholder='Password'
                                            value={values.password}
                                            endAdornment={

                                                <IconButton
                                                    onClick={() => handleClickShowPassword('password')}

                                                >
                                                    {values.showPassword ? <Visibility /> : <VisibilityOff />}
                                                </IconButton>

                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            <Button className='Save_btn_in_Password' variant=" " style={{ color: ' white', background: "rgba(230, 9, 101, 1)" }}>Change</Button>






                        </div>

                    </div>

                </div>


            </div>


        </>
    )
}

export default Profile_Password;