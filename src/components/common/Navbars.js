import React from 'react';
import Typography from '@mui/material/Typography';
import { Navbar, NavDropdown, Nav, Form, FormControl } from 'react-bootstrap';
import { Link } from 'react-router-dom';

//Importing Pictures
import Logo from '../../assets/navbar/Logo.svg';
import Line1 from '../../assets/navbar/Line1.svg';
import pakistanflag from '../../assets//navbar/pakistanflag.svg';

//Header Slider Images
import cafe from '../../assets/headerImages/cafe.svg';
import electronics from '../../assets/headerImages/electronics.svg';
import football from '../../assets/headerImages/football.svg';
import game from '../../assets/headerImages/game.svg';
import hotels from '../../assets/headerImages/hotels.svg';
import menclothes from '../../assets/headerImages/menclothes.svg';
import womenclothes from '../../assets/headerImages/womenclothes.svg';
import phone from '../../assets/headerImages/phone.svg';
import restaurants from '../../assets/headerImages/restaurants.svg';
import saloon from '../../assets/headerImages/saloon.svg';

//Importing Icons
import LocationOffIcon from '@mui/icons-material/LocationOff';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

//Importing Avatar
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

function Navbars() {


    return (

        <Navbar expand="lg" className='navbar'>
            <div>
                <div className='navbar_Logo'>
                    <img src={Logo} />
                    <div className='logo_Text'>
                        AdZone
                    </div>
                </div>
            </div>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <Navbar.Toggle aria-controls="basic-navbar-nav" style={{ color: '#E60965' }} />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav.Link className='navigation_Link'>
                    <div className='navigation'>
                        <LocationOffIcon className='locationIcon' />

                        <Typography>
                            <div className='navigationText'>
                                <div className='navigationText1'>
                                    No Access
                                </div>
                                <div className='navigationText2'>
                                    <a href="#">Set Location</a>
                                </div>
                            </div>
                        </Typography>

                    </div>
                </Nav.Link>
                &nbsp;&nbsp;&nbsp;&nbsp;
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
                    <SearchIcon className='searchIcon nav1' />
                </div>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <div className='flag navigation_Link'>
                    <div className='flagPakistan'>
                        <img src={pakistanflag} />
                    </div>
                    <div className='pakistan_Flag_Arrow'>
                        <KeyboardArrowDownIcon />
                    </div>
                </div>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Nav.Link className='navigation_Link'>
                    <div className='avatar'>
                        <Stack direction="row" spacing={2}>
                            <Avatar alt="Remy Sharp" />
                        </Stack>
                        &nbsp;
                        <Typography>
                            <div className='avatar_Text'>
                                <div className='avatar_Text1'>
                                    Hello!
                                </div>
                                <div className='avatar_Text2'>
                                    <a href="#">Login/</a>
                                    <a href="#">Register</a>
                                </div>
                            </div>
                        </Typography>
                    </div>
                </Nav.Link>


                <Nav className="navbar_Slider flex-column">

                    <ul>
                        <div className="list_Items_Navbar">
                            <Link to="/">
                                <li> <img src={womenclothes} /> &nbsp; Women Clothes</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={menclothes} />  &nbsp; Men Clothes</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={football} /> &nbsp; Sports</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={cafe} /> &nbsp; Cafe</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={restaurants} /> &nbsp; Restaurants</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={hotels} /> &nbsp; Hotel & Resorts</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={phone} /> &nbsp; Mobiles & Laptops</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={game} /> &nbsp; Women Clothes</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={electronics} /> &nbsp; Electronics</li>
                            </Link>
                            <Link to="/">
                                <li> <img src={saloon} /> &nbsp; Saloon & Spa</li>
                            </Link>

                        </div>
                    </ul>

                </Nav>

            </Navbar.Collapse>


        </Navbar>
    )
}

export default Navbars;