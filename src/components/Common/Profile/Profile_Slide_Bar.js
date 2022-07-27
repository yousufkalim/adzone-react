import React from 'react'
import HouseIcon from '@mui/icons-material/House';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PasswordIcon from '@mui/icons-material/Password';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Link, } from "react-router-dom";

const Profile_Slidebar = () => {
    return (
        <>
            <>
                <div className="wrapper">
                    <nav id="sidebar">
                        <div class="sidebar-header">
                            <p className='Profile_Text P_text '>PROFILE</p>
                        </div>
                        <ul class="list-unstyled components Hidden ">
                            <div className="align">
                                {/* <div className="Hover_Div "> */}
                                <li className='  List_div' >
                                    <Link className='Account ' to="/profile">
                                        <div className='Icondesc' >
                                            <HouseIcon className='icons' />
                                            Account
                                        </div>
                                    </Link>
                                </li>
                                {/* </div> */}
                                {/* <div className="Hover_Div   "> */}
                                <li className='  List_div'>
                                    <Link className='Account' to="/profileedit">
                                        <div className='Icondesc' >
                                            <FmdGoodIcon className='icons2' />
                                            Address
                                        </div>
                                    </Link>
                                </li>
                                {/* </div> */}
                                {/* <div className="Hover_Div   "> */}
                                <li className='  List_div'>
                                    <Link className='Account' to="/profilenotification">
                                        <div className='Icondesc' >
                                            <NotificationsIcon className='icons3' />
                                            Notification
                                        </div>
                                    </Link>
                                </li>
                                {/* </div> */}
                                {/* <div className="Hover_Div   "> */}
                                <li className='  List_div '>
                                    <Link className='Account' to="/profilepassword">
                                        <div className="Icondesc">
                                            <PasswordIcon className='icons4' />
                                            Password
                                        </div>
                                    </Link>
                                </li>
                                {/* </div> */}
                                {/* <div className="Hover_Div   "> */}
                                <li className=' List_div'>
                                    <a className='Account' href="">
                                        <div className="Icondesc">
                                            <InfoOutlinedIcon className='icons5' />
                                            About
                                        </div>
                                    </a>
                                </li>
                                {/* </div> */}
                            </div>
                        </ul>
                        <div class="sidebar-header ">
                            <p className='Profile_Text1 RP'>PR</p>
                        </div>
                        <ul class="list-unstyled components Visible pt-5 border-danger">
                            <div className="Hover_Div d-flex justify-content-center  ">
                                <li className='d-flex justify-content-center List_div'>
                                    <Link className='Account ' to="profile">
                                        <HouseIcon className='icons' />
                                    </Link>
                                </li>
                            </div>
                            <div className="Hover_Div d-flex justify-content-center  ">
                                <li className='d-flex justify-content-center List_div'>
                                    <Link className='Account' to="/profileedit">
                                        <FmdGoodIcon className='icons2' />
                                    </Link>
                                </li>
                            </div>
                            <div className="Hover_Div d-flex justify-content-center  ">
                                <li className='d-flex justify-content-center List_div'>
                                    <Link className='Account' to="/profilenotification">
                                        <NotificationsIcon className='icons3' />
                                    </Link>
                                </li>
                            </div>
                            <div className="Hover_Div d-flex justify-content-center  ">
                                <li className='d-flex justify-content-center List_div '>
                                    <Link className='Account' to="/profilepassword">
                                        <PasswordIcon className='icons4' />
                                    </Link>
                                </li>
                            </div>
                            <div className="Hover_Div d-flex justify-content-center  ">
                                <li className='d-flex justify-content-center List_div'>
                                    <a className='Account' href="">
                                        <InfoOutlinedIcon className='icons5' />
                                    </a>
                                </li>
                            </div>
                        </ul>
                    </nav >
                </div >
            </>
        </>
    )
}
export default Profile_Slidebar;