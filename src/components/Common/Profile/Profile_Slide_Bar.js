import { useState, useEffect } from 'react'
import HouseIcon from '@mui/icons-material/House';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Link, } from "react-router-dom";

const Profile_Slidebar = () => {
    const [isActive, setActive] = useState(0);
    useEffect(() => {
        const currentPath = window.location.pathname;
        if (currentPath === "/profile") {
            setActive(1)
        } else if (currentPath === "/profileedit") {
            setActive(2);
        }
        else if (currentPath === "/profilenotification") {
            setActive(3);
        }
        else if (currentPath === "/profilepassword") {
            setActive(4);
        }
        else if (currentPath === "/profilepassword") {
            setActive(5);
        }
    }, [])

    return (
        <>
            <div className="wrapper">
                <nav id="sidebar">
                    <div class="sidebar-header">
                        <p className='Profile_Text P_text '>PROFILE</p>
                    </div>
                    <ul class="list-unstyled components Hidden ">
                        <div className="alignSide">
                            {/* <div className="Hover_Div "> */}
                            <li className='List_div' >
                                <Link className={`${isActive === 1 && "active"} Account`} to="/profile">
                                    <div className='IcondescContainer' >
                                        <div className='Icondesc' >
                                            <HouseIcon className='icons' />
                                            Account
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            {/* </div> */}
                            {/* <div className="Hover_Div   "> */}
                            <li className='  List_div'>
                                <Link className={`${isActive === 2 && "active"} Account`} to="/profileedit">
                                    <div className='Icondesc' >
                                        <FmdGoodIcon className='icons2' />
                                        Address
                                    </div>
                                </Link>
                            </li>
                            {/* </div> */}
                            {/* <div className="Hover_Div   "> */}
                            <li className='  List_div'>
                                <Link className={`${isActive === 3 && "active"} Account`} to="/profilenotification">
                                    <div className='Icondesc' >
                                        <NotificationsIcon className='icons3' />
                                        Notification
                                    </div>
                                </Link>
                            </li>
                            {/* </div> */}
                            {/* <div className="Hover_Div   "> */}
                            <li className='  List_div '>
                                <Link className={`${isActive === 4 && "active"} Account`} to="/profilepassword">
                                    <div className="Icondesc">
                                        <LockOutlinedIcon className='icons4' />
                                        Password
                                    </div>
                                </Link>
                            </li>
                            {/* </div> */}
                            {/* <div className="Hover_Div   "> */}
                            <li className=' List_div'>
                                <Link className={`${isActive === 5 && "active"} Account`} to="/profile">
                                    <div className="Icondesc">
                                        <InfoOutlinedIcon className='icons5' />
                                        About
                                    </div>
                                </Link>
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
                                {console.log(isActive, "active")}
                                <Link className={`${isActive === 1 && "active"} Account`} to="/profile">
                                    <HouseIcon className='icons' />
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center List_div'>
                                <Link className={`${isActive === 2 && "active"} Account`} to="/profileedit">
                                    <FmdGoodIcon className='icons2' />
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center List_div'>
                                <Link className={`${isActive === 3 && "active"} Account`} to="/profilenotification">
                                    <NotificationsIcon className='icons3' />
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center List_div '>
                                <Link className={`${isActive === 4 && "active"} Account`} to="/profilepassword">
                                    <LockOutlinedIcon className='icons4' />
                                </Link>
                            </li>
                        </div>
                        <div className="Hover_Div d-flex justify-content-center  ">
                            <li className='d-flex justify-content-center List_div'>
                                <Link className={`${isActive === 5 && "active"} Account`} to="">
                                    <InfoOutlinedIcon className='icons5' />
                                </Link>
                            </li>
                        </div>
                    </ul>
                </nav >
            </div >
        </>
    )
}
export default Profile_Slidebar;