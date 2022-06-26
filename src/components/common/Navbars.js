import React from 'react'
import { NavDropdown, Form, FormControl } from 'react-bootstrap';
import Logo from '../../assets/Logo.svg';
import navigation from '../../assets/navigation.svg';
import searchicon from '../../assets/searchicon.svg';
import Line1 from '../../assets/Line1.svg';
import pakistanflag from '../../assets/pakistanflag.svg';
import user from '../../assets/user.svg';
import flagicon from '../../assets/flagicon.svg';
function Navbars() {
    return (
        <div className='navbar_Main'>
            <div style={{ width: '22%', display: 'flex', justifyContent: 'space-between' }}>
                <div className='navbar_Logo'>
                    <img src={Logo} />
                    <div className='logo_Text'>
                        AdZone
                    </div>
                </div>

                <div className='navigation'>
                    <img src={navigation} />&nbsp;
                    <div className='navigationText'>
                        <span className='navigationText1' style={{
                            color: '#828282', fontSize: '11px', padding: '4%'
                        }}>
                            No Access
                        </span>
                        <br />
                        <span style={{ color: '#E60965', fontSize: '14px', fontWeight: '600' }}>
                            Set Location
                        </span>
                    </div>
                </div>
            </div>
            <div className='navbar_Search_Bar'>
                <Form className="d-flex">
                    <NavDropdown className="dropdown" title="All" id="navbarScrollingDropdown">

                    </NavDropdown>
                    <img src={Line1} />
                    <FormControl className="navbar_Search_Bar_Field"
                        type="search"
                        placeholder="Search Sales and Stores"
                        aria-label="Search" />

                </Form>
                <img className="searchIcon" src={searchicon} />
            </div>

            <div className='flag'>
                <img src={pakistanflag} />&nbsp;
                <img src={flagicon} />
            </div>
            <div className='avatar'>
                <img src={user} alt="/" />&nbsp;
                <div className='user1'>
                    <span style={{ color: '#828282', fontSize: '12px', fontWeight: '400', padding: '4%' }}>
                        Hello!</span>
                    <br />
                    <span style={{ color: '#16161E', fontSize: '14px', fontWeight: '500', padding: '4%' }}>
                        Login/Register
                    </span>
                </div>
            </div>

        </div>
    )
}

export default Navbars;