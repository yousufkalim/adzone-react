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
            <div className="wrapper">
                <nav id="sidebar">
                    <div class="sidebar-header">
                        <p className='Profile_Text P_text '>PROFILE</p>
                    </div>
                    <ul class="list-unstyled components Hidden  pt-5">
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div  -danger' >
                                <Link className='Account ' to="/profile">
                                    <HouseIcon className='icons' />
                                    Account
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>

                                <Link className='Account ' to="/profileedit">
                                    <FmdGoodIcon className='icons2' />
                                    Address
                                </Link>

                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <Link className='Account ' to="/profilenotification">
                                    <NotificationsIcon className='icons3' />
                                    Notification
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div '>
                                <Link className='Account ' to="/profilepassword">
                                    <PasswordIcon className='icons4' />
                                    Password
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <a className='Account' href="">
                                    <InfoOutlinedIcon className='icons5' />
                                    About
                                </a>
                            </li>
                        </div>
                    </ul>
                    <div class="sidebar-header ">
                        <p className='Profile_Text1 RP'>PR</p>
                    </div>
                    <ul class="list-unstyled components Visible pt-5">
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <a className='Account ' href="">
                                    <HouseIcon className='icons' />
                                </a>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <a className='Account ' href="">
                                    <FmdGoodIcon className='icons2' />
                                </a>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <a className='Account ' href="">
                                    <NotificationsIcon className='icons3' />
                                </a>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div '>
                                <a className='Account ' href="">
                                    <PasswordIcon className='icons4' />
                                </a>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center  List_div'>
                                <a className='Account' href="">
                                    <InfoOutlinedIcon className='icons5' />
                                </a>
                            </li>
                        </div>
                    </ul>
                </nav >
            </div >
        </>
    )
}
export default Profile_Slidebar;