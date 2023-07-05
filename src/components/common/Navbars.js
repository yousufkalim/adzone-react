/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/alt-text */
import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { Navbar, NavDropdown, Nav, Form, FormControl } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useHistory } from 'react-router-dom';
import RightArrow from '../../assets/RightArrow.svg';

//Importing Pictures
import Logo from '../../assets/navbar/Logo.svg';
import Line1 from '../../assets/navbar/Line1.svg';
import pakistanflag from '../../assets//navbar/pakistanflag.svg';
import currentLocation from '../../assets/navbar/currentLocation.svg';
import TextField from '@mui/material/TextField';
import { mediaUrl } from '../../config';

//Importing Icons
import LocatIcon from '../../assets/LocatIcon.svg';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

//Importing Avatar
import Avatar from '@mui/material/Avatar';
import { ReactComponent as Favorite } from '../../assets/navbar/favorite.svg';
import { ReactComponent as Notification } from '../../assets/navbar/notification.svg';
import { ReactComponent as Terms } from '../../assets/navbar/terms.svg';
import { ReactComponent as Privacy } from '../../assets/navbar/privacy.svg';
import { ReactComponent as SignOut } from '../../assets/navbar/signout.svg';
import { ReactComponent as Stores } from '../../assets/navbar/stores.svg';
import { ReactComponent as Sales } from '../../assets/navbar/sales.svg';
import API from '../../api';
import { toast, ToastContainer } from 'react-toastify';

import { UpdateStore } from '../../StoreContext';

const style = {
  position: 'absolute',
  top: '19%',
  left: '38%',
  transform: 'translate(-50%, -50%)',
  width: '40%',
  bgcolor: 'background.paper',
  border: 'none',
  borderRadius: '10px',
  boxShadow: 24,
  p: 4
};

function Navbars(props) {
  const user = JSON.parse(localStorage.getItem('user'));
  const history = useHistory();

  const [lat, setLat] = useState();
  const [lon, setLon] = useState();
  const [open, setOpen] = React.useState(false);
  const [openFavorite, setOpenFavorite] = React.useState(false);
  const [selected, setSelected] = React.useState('All');
  const [updateData, setUpdateData] = useState({
    name: user?.name,
    phone_number: user?.phone_number,
    image: user?.photo
  });
  const [updateImage, setUpdateImage] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [search, setSearch] = useState();
  const [searchData, setSearchData] = useState();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu = Boolean(anchorEl);
  const handleClick = event => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const Search = async () => {
    if (search?.length) {
      localStorage.setItem('search', search);
      if (selected === 'All') {
        history.push('/search-all');
      } else if (selected === 'Sales') {
        history.push('/searchads');
      } else if (selected === 'Brands') {
        history.push('/searchstores');
      }
    } else {
      toast.error('Please enter something'); // Show toast error message
    }
  };
  const enterSearchkey = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      Search();
    }
  };

  const handleClickLogo = async () => {
    history.push('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('flag');
    localStorage.removeItem('user');
    history.push('/');
    window.location.reload();
  };
  const handleProfile = () => {
    history.push('/profile');
  };
  const handleNotification = () => {
    history.push('/notification');
  };
  const handleFavoriteSales = () => {
    history.push('/favoritesales');
  };
  const handleFavoriteStores = () => {
    history.push('/favoritestores');
  };
  const handleTermsandConditions = () => {
    history.push('/termsandconditions');
  };
  const handlePrivacyPolicy = () => {
    history.push('/privacy');
  };

  useEffect(() => {
    getLocationUser();
    navigator.geolocation.getCurrentPosition(postion => {
      setLat(postion.coords.latitude);
      setLon(postion.coords.longitude);
    });
  }, []);

  const get_lAt_lang = async () => {
    await API('get', `/address/getArea?lat=${lat}&lng=${lon}`).then(res => {
      const data = res?.data?.address;
      setSearchData(data);

      updateUserData(data?.lat, data?.lon, data?.city, data?.area);
    });
  };
  const updateUserData = async (lat, lng, city, area) => {
    const currentLocation = {
      lat,
      lng,
      city,
      area
    };
    const user = JSON.parse(localStorage.getItem('user'));
    const newObj = {
      first_name: user.first_name,
      last_name: user.last_name,
      phone_number: user.phone_number,
      current_location: currentLocation
    };

    const getLocations = await API('put', `/users/${user?._id}`, newObj);

    getLocationUser();
  };

  const getLocationUser = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const getLocations = await API('get', `/users/${user._id}`);
    const data = getLocations?.data?.user?.current_location;
    setSearchData(data);
  };

  return (
    <>
      <>
        <div>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description">
            <Box sx={style}>
              <div className="navbarModal">
                <div>
                  <Typography id="modal-modal-title" variant="h6" component="h2">
                    <span> Location </span>
                  </Typography>
                </div>
                <div className="navbarModalTextField">
                  <TextField
                    className=""
                    value={searchData?.area}
                    id="standard-basic"
                    // label="Set your location"
                  />
                  <div style={{ cursor: 'pointer' }}>
                    <img onClick={get_lAt_lang} src={currentLocation} alt="dfsdfs" />
                  </div>
                </div>
              </div>
            </Box>
          </Modal>
        </div>
        <div className="navbarMainDiv">
          <Navbar expand="lg" className="navbar_">
            <div className="navbar_Main_Logo">
              <div className="navbar_Logo" onClick={handleClickLogo} style={{ cursor: 'pointer' }}>
                <img src={Logo} />
                <div className="logo_Text">AdZone</div>
              </div>
            </div>
            <Navbar.Toggle aria-controls="basic-navbar-nav" style={{ color: '#E60965' }} />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav.Link className="navigation_Link">
                <div className="navigation">
                  <img src={LocatIcon} alt="" className="locationIcon" />
                  <Typography className="navigationClass">
                    <div className="navigationText" onClick={handleOpen}>
                      <div className="navigationText1">
                        {' '}
                        {searchData ? 'Your Location' : 'No Access'}
                      </div>
                      <div className="navigationText2">
                        <a className="getLocat" href="#">
                          {searchData
                            ? searchData?.area.length > 12
                              ? searchData?.area.substring(0, 10) + '..'
                              : searchData?.area
                            : 'Set Location'}
                        </a>
                      </div>
                    </div>
                  </Typography>
                </div>
              </Nav.Link>
              <div className="navbar_Search_Bar">
                <Form className="d-flex navbarSearchBarForm">
                  <div className="navbarFormControlDiv">
                    <NavDropdown
                      className="dropdown"
                      title={selected ? selected : 'All'}
                      defaultTitle="All"
                      id="navbarScrollingDropdown">
                      <NavDropdown.Item onClick={e => setSelected('All')}>All</NavDropdown.Item>
                      <NavDropdown.Item onClick={e => setSelected('Brands')}>
                        Brands
                      </NavDropdown.Item>
                      <NavDropdown.Item onClick={e => setSelected('Sales')}>Sales</NavDropdown.Item>
                    </NavDropdown>
                    <img style={{ height: '35px' }} src={Line1} />
                    <FormControl
                      className="navbar_Search_Bar_Field"
                      type="search"
                      placeholder="Search Sales and Stores"
                      aria-label="Search"
                      value={search}
                      onChange={e => {
                        setSearch(e.target.value);
                      }}
                      onKeyDown={enterSearchkey}
                    />
                    <SearchIcon className="searchIcon nav1" onClick={Search} />
                  </div>
                </Form>
              </div>
              <div className="flag flag_Link navigation_Link">
                <div className="flagPakistan">
                  <img src={pakistanflag} />
                </div>
                <div className="pakistan_Flag_Arrow">
                  <KeyboardArrowDownIcon />
                </div>
              </div>
              <Nav.Link className="navigation_Link">
                <div className="avatar" onClick={handleClick}>
                  {updateData?.image ? (
                    <>
                      <img
                        src={
                          updateImage
                            ? URL.createObjectURL(updateData?.image)
                            : `${mediaUrl}${user.photo}`
                        }
                        style={{
                          width: '44px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          height: '44px'
                        }}
                      />
                    </>
                  ) : (
                    <Avatar onClick={handleClick} alt="Remy Sharp" />
                  )}
                  &nbsp;
                  <Typography>
                    <div className="avatar_Text">
                      <div className="avatar_Text1">Hello!</div>
                      {user ? (
                        <>
                          <div className="avatar_Text2">
                            <a href="#">{user ? user.first_name : 'Register'}</a>
                          </div>
                        </>
                      ) : (
                        <>
                          <Link to="/login" style={{ textDecorationLine: 'none' }}>
                            <div className="avatar_Text2">
                              <a href="#">Login/</a>
                              <a href="#">Register</a>
                            </div>
                          </Link>
                        </>
                      )}
                    </div>
                  </Typography>
                </div>
              </Nav.Link>
              <Nav
                className={`${
                  history.location.pathname === '/' ? 'navbar_Slider flex-column' : ''
                } `}>
                {/* <Nav className="navbar_Slider flex-column"> */}
                <ul>
                  <div className="list_Items_Navbar">
                    {props?.allCategories?.categories?.map(item => {
                      return (
                        <Link to="/">
                          <li>
                            <img className="cat_img" src={mediaUrl + item?.photo} /> &nbsp;
                            {item.name}
                          </li>
                        </Link>
                      );
                    })}
                  </div>
                </ul>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </div>
      </>
      {user ? (
        <>
          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            open={openMenu}
            onClose={handleCloseMenu}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: 'visible',
                filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                background: '#ffffff',
                borderRadius: '20px',
                width: '17%',
                padding: '1% .5% 0 .5%',
                mt: 1.5,
                '& .MuiAvatar-root': {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1
                },
                '&:before': {
                  content: '""',
                  display: 'block',
                  position: 'absolute',
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: 'background.paper',
                  transform: 'translateY(-50%) rotate(45deg)',
                  zIndex: 0
                }
              }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}>
            <MenuItem className="menuItemData" onClick={handleProfile}>
              {updateData?.image ? (
                <>
                  <img
                    src={
                      updateImage
                        ? URL.createObjectURL(updateData?.image)
                        : `${mediaUrl}${user.photo}`
                    }
                    style={{
                      width: '44px',
                      borderRadius: '50%',
                      height: '44px',
                      objectFit: 'cover'
                    }}
                    onClick={handleClick}
                  />
                </>
              ) : (
                <Avatar alt="Remy Sharp" />
              )}
              &nbsp;
              <div className="PR_user">
                <p style={{ margin: '0', fontSize: '16px', color: '#E60965', fontWeight: '600' }}>
                  {user ? user.first_name + ' ' + user.last_name : 'No user'}
                </p>
                <p
                  className="userEmail_Menu"
                  style={{ margin: '0', fontSize: '14px', color: '#828282', paddingBottom: '5px' }}>
                  {user ? user.email : 'No email found'}
                </p>
              </div>
            </MenuItem>
            <Divider sx={{ color: '#DBDBDB', height: '2px !important' }} variant="middle" />

            <MenuItem className="NavMenuItems" onClick={() => setOpenFavorite(!openFavorite)}>
              <ListItemIcon>
                <Favorite />
              </ListItemIcon>
              Favorite
              <span
                className="rightArrow"
                style={{ marginLeft: 'auto', marginRight: '10px', float: 'right' }}>
                <img src={RightArrow} alt="" />
              </span>
            </MenuItem>
            {openFavorite && (
              <div style={{ paddingLeft: '5%' }}>
                <MenuItem className="NavMenuItems" onClick={handleFavoriteStores}>
                  <ListItemIcon>
                    <Stores />
                  </ListItemIcon>
                  Stores
                </MenuItem>
                <MenuItem className="NavMenuItems" onClick={handleFavoriteSales}>
                  <ListItemIcon>
                    <Sales />
                  </ListItemIcon>
                  Sales
                </MenuItem>
              </div>
            )}
            <MenuItem className="NavMenuItems" onClick={handleNotification}>
              <ListItemIcon>
                <Notification />
              </ListItemIcon>
              Notification
            </MenuItem>
            <Divider sx={{ color: '#DBDBDB', height: '2px !important' }} variant="middle" />
            <MenuItem className="NavMenuItems" onClick={handleTermsandConditions}>
              <ListItemIcon>
                <Terms fontSize="small" />
              </ListItemIcon>
              Terms and Conditions
            </MenuItem>
            <MenuItem className="NavMenuItems" onClick={handlePrivacyPolicy}>
              <ListItemIcon>
                <Privacy fontSize="small" />
              </ListItemIcon>
              Privacy Policy
            </MenuItem>
            <Divider sx={{ color: '#DBDBDB', height: '2px !important' }} variant="middle" />
            <MenuItem className="NavMenuItems" onClick={handleLogout}>
              <ListItemIcon>
                <SignOut fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </Menu>
        </>
      ) : (
        ''
      )}
    </>
  );
}

export default Navbars;
