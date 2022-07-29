import React from 'react'
import Profile_Slidebar from '../Common/Profile/Profile_Slide_Bar'
import Switch from "./Switch"
const Profile_Notifications = () => {
    return (
        <>
            <div className="container-fluid   ">

                <div className="row Profile_Main_Box">

                    <div className='col-xl-3 col-lg-3 col-md-3 col-sm-3 col-3 Profile_SideBar_Coloum  '>

                        <Profile_Slidebar />

                    </div>

                    <div className=" col-xl-9 col-lg-9 col-md-9 col-sm-9 col-9 Profile_Coloum">
                        <div className="container-fluid mt-5">
                            <div className="row">
                                <div className="heading">
                                    <div className="content" >
                                        <p className="Notifications_Title" >Notifications</p>
                                        <p className="Notifications_Sub_Title" >Many desktop publishing packages and web page editors </p>
                                    </div>
                                    <div className="Buttonbox">
                                        <button>TURN ON ALL</button>
                                    </div>
                                </div>
                                <hr style={{ width: '90%', marginLeft: "2%" }} />

                                <div className="Profile_Notification_Phone_Number_div mt-5   ">
                                    <div>
                                        <p className='Notification_List_heading'>Phone Number</p>
                                        <p className='Notification_List_Sub_heading'>Lorem Ipsum is simply dummy text of the printing</p>
                                    </div>
                                    <Switch className="Switch" />
                                </div>

                                <div className="Profile_Notification_Phone_Number_div">
                                    <div>
                                        <p className='Notification_List_heading mt-4'>Email</p>
                                        <p className='Notification_List_Sub_heading'>Lorem Ipsum is simply dummy text of the printing</p>
                                    </div>

                                    <Switch className="Switch " />
                                </div>

                                <div className="Profile_Notification_Phone_Number_div">
                                    <div>
                                        <p className='Notification_List_heading mt-4'>Sales</p>
                                        <p className='Notification_List_Sub_heading'>Lorem Ipsum is simply dummy text of the printing</p>
                                    </div>

                                    <Switch className="Switch" />
                                </div>

                                <div className="Profile_Notification_Phone_Number_div    ">
                                    <div>
                                        <p className='Notification_List_heading mt-4'>Stores/Companies</p>
                                        <p className='Notification_List_Sub_heading'>Lorem Ipsum is simply dummy text of the printing</p>
                                    </div>

                                    <Switch className="Switch" />
                                </div>



                            </div>
                        </div>
                    </div>

                </div>


            </div>

        </>
    )
}

export default Profile_Notifications;