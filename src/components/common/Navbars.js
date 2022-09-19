import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { Navbar, NavDropdown, Nav, Form, FormControl } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";
import useGeoLocation from "../userGeoLocation.js";

//Importing Pictures
import Logo from "../../assets/navbar/Logo.svg";
import Line1 from "../../assets/navbar/Line1.svg";
import pakistanflag from "../../assets//navbar/pakistanflag.svg";

//Header Slider Images
import cafe from "../../assets/headerImages/cafe.svg";
import electronics from "../../assets/headerImages/electronics.svg";
import football from "../../assets/headerImages/football.svg";
import game from "../../assets/headerImages/game.svg";
import hotels from "../../assets/headerImages/hotels.svg";
import menclothes from "../../assets/headerImages/menclothes.svg";
import womenclothes from "../../assets/headerImages/womenclothes.svg";
import phone from "../../assets/headerImages/phone.svg";
import restaurants from "../../assets/headerImages/restaurants.svg";
import saloon from "../../assets/headerImages/saloon.svg";
import currentLocation from "../../assets/navbar/currentLocation.svg";
import TextField from "@mui/material/TextField";

//Importing Icons
import LocationOffIcon from "@mui/icons-material/LocationOff";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LoginPage from "../../containers/Login";

//Importing Avatar
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import { ReactComponent as Favorite } from "../../assets/navbar/favorite.svg";
import { ReactComponent as FavoriteColor } from "../../assets/navbar/favoriteColor.svg";
import { ReactComponent as Notification } from "../../assets/navbar/notification.svg";
import { ReactComponent as NotificationColor } from "../../assets/navbar/notificatonColor.svg";
import { ReactComponent as Terms } from "../../assets/navbar/terms.svg";
import { ReactComponent as TermsColor } from "../../assets/navbar/termsColor.svg";
import { ReactComponent as Privacy } from "../../assets/navbar/privacy.svg";
import { ReactComponent as PrivacyColor } from "../../assets/navbar/privacyColor.svg";
import { ReactComponent as SignOut } from "../../assets/navbar/signout.svg";
import { ReactComponent as Stores } from "../../assets/navbar/stores.svg";
import { ReactComponent as StoresColor } from "../../assets/navbar/storesColor.svg";
import { ReactComponent as Sales } from "../../assets/navbar/sales.svg";
import { ReactComponent as SalesColor } from "../../assets/navbar/salesColor.svg";
import nextIconDropDown from "../../assets/navbar/nextIconDropDown.svg";

import { UpdateStore } from "../../StoreContext";

const style = {
  position: "absolute",
  top: "19%",
  left: "38%",
  transform: "translate(-50%, -50%)",
  width: "40%",
  bgcolor: "background.paper",
  border: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};

function Navbars() {
  const location = useGeoLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const history = useHistory();

  const [open, setOpen] = React.useState(false);
  const [openIcon, setOpenIcon] = useState(false);
  const [openFavorite, setOpenFavorite] = React.useState(false);

  const [selected, setSelected] = React.useState("");

  const updateStore = UpdateStore();
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [search, setSearch] = useState();
  const [searchData, setSearchData] = useState();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const Search = async () => {
    localStorage.setItem("search", search);
    if (selected === "All") {
      history.push("/search-all");
    } else if (selected === "Sales") {
      history.push("/searchads");
    } else if (selected === "Brands") {
      history.push("/searchstores");
    }
  };
  const handleClickLogo = async () => {
    history.push("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    history.push("/");
    window.location.reload();
  };
  const handleProfile = () => {
    history.push("/profile");
  };
  const handleNotification = () => {
    history.push("/notification");
  };
  const handleFavoriteSales = () => {
    history.push("/favoritesales");
  };
  const handleFavoriteStores = () => {
    history.push("/favoritestores");
  };
  const handleTermsandConditions = () => {
    history.push("/termsandconditions");
  };
  const handlePrivacyPolicy = () => {
    history.push("/privacy");
  };
  return (
    <>
      <>
        {/* {openLogin ? (
        <LoginPage openLogin={openLogin} setOpenLogin={setOpenLogin} />
      ) : ( */}
        <div>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <div className="navbarModal">
                <div>
                  <Typography
                    id="modal-modal-title"
                    variant="h6"
                    component="h2"
                  >
                    <span> Location </span>
                  </Typography>
                </div>
                <div className="navbarModalTextField">
                  <TextField
                    className=""
                    id="standard-basic"
                    label="Set your location"
                  />
                  <div>
                    {location.loaded
                      ? JSON.stringify(location)
                      : "location data not available"}
                  </div>
                  <div>
                    <img src={currentLocation} />
                  </div>
                </div>
              </div>
            </Box>
          </Modal>
        </div>
        <div className="navbarMainDiv">
          <Navbar expand="lg" className="navbar_">
            <div className="navbar_Main_Logo">
              <div
                className="navbar_Logo"
                onClick={handleClickLogo}
                style={{ cursor: "pointer" }}
              >
                <img src={Logo} />
                <div className="logo_Text">AdZone</div>
              </div>
            </div>

            <div className="loginaa">
              <div className="avatarResponsive">
                <IconButton
                  direction="row"
                  spacing={2}
                  onClick={handleClick}
                  size="small"
                  sx={{ ml: 2 }}
                  aria-controls={open ? "account-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                >
                  <Avatar alt="Remy Sharp" />
                </IconButton>
                &nbsp;
                <Typography>
                  <div className="avatar_Text">
                    <div className="avatar_Text1_Responsive">Hello!</div>
                    {user ? (
                      <>
                        <div className="avatar_Text2">
                          <a href="#">{user ? user.name : "Register"}</a>
                        </div>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          style={{ textDecorationLine: "none" }}
                        >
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
            </div>
            <div>
              <Navbar.Toggle
                aria-controls="basic-navbar-nav"
                style={{ color: "#E60965" }}
              />
            </div>

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav.Link className="navigation_Link">
                <div className="navigation">
                  <LocationOffIcon className="locationIcon" />
                  <Typography className="navigationClass">
                    <div className="navigationText">
                      <div className="navigationText1">No Access</div>
                      <div className="navigationText2">
                        <a href="#" onClick={handleOpen}>
                          Set Location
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
                      title={selected ? selected : "All"}
                      defaultTitle="All"
                      id="navbarScrollingDropdown"
                    >
                      <NavDropdown.Item onClick={(e) => setSelected("All")}>
                        All
                      </NavDropdown.Item>
                      <NavDropdown.Item onClick={(e) => setSelected("Brands")}>
                        Brands
                      </NavDropdown.Item>
                      <NavDropdown.Item onClick={(e) => setSelected("Sales")}>
                        Sales
                      </NavDropdown.Item>
                    </NavDropdown>
                    <img src={Line1} />
                    <FormControl
                      className="navbar_Search_Bar_Field"
                      type="search"
                      placeholder="Search Sales and Stores"
                      aria-label="Search"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                      }}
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
                <div className="avatar">
                  <IconButton
                    direction="row"
                    spacing={2}
                    onClick={handleClick}
                    size="small"
                    sx={{ ml: 2 }}
                    aria-controls={open ? "account-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                  >
                    <Avatar alt="Remy Sharp" />
                  </IconButton>
                  &nbsp;
                  <Typography>
                    <div className="avatar_Text">
                      <div className="avatar_Text1">Hello!</div>
                      {user ? (
                        <>
                          <div className="avatar_Text2">
                            <a href="#">{user ? user.name : "Register"}</a>
                          </div>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/login"
                            style={{ textDecorationLine: "none" }}
                          >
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
              <Nav className="navbar_Slider flex-column">
                <ul>
                  <div className="list_Items_Navbar">
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={womenclothes} /> &nbsp; Women Clothes
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={menclothes} /> &nbsp; Men Clothes
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={football} /> &nbsp; Sports
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={cafe} /> &nbsp; Cafe
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={restaurants} /> &nbsp; Restaurants
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={hotels} /> &nbsp; Hotel & Resorts
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={phone} /> &nbsp; Mobiles & Laptops
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={game} /> &nbsp; Women Clothes
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={electronics} /> &nbsp; Electronics
                      </li>
                    </Link>
                    <Link to="/">
                      <li>
                        {" "}
                        <img src={saloon} /> &nbsp; Saloon & Spa
                      </li>
                    </Link>
                  </div>
                </ul>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </div>
      </>
      {user ? (
        <>
          {/* <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
       <Typography sx={{ minWidth: 100 }}>Contact</Typography>
       <Typography sx={{ minWidth: 100 }}>Profile</Typography>
       <Tooltip title='Account settings'>
         <IconButton
           onClick={handleClick}
           size='small'
           sx={{ ml: 2 }}
           aria-controls={open ? 'account-menu' : undefined}
           aria-haspopup='true'
           aria-expanded={open ? 'true' : undefined}
         >
           <Avatar sx={{ width: 32, height: 32 }}>M</Avatar>
         </IconButton>
       </Tooltip>
     </Box> */}
          <Menu
            className="menuLogin"
            anchorEl={anchorEl}
            id="account-menu"
            open={openMenu}
            onClose={handleCloseMenu}
            // onClick={handleCloseMenu}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                background: "#ffffff",
                borderRadius: "20px",
                width: "300px",
                padding: "1% .5% 0 .5%",
                mt: 1.5,
                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&:before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <MenuItem onClick={handleProfile}>
              <Avatar />
              <div>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    color: "#E60965",
                    fontWeight: "600",
                  }}
                >
                  {user ? user.name : "No user"}
                </p>
                <p style={{ margin: "0", fontSize: "14px", color: "#828282" }}>
                  {user ? user.email : "No email found"}
                </p>
              </div>
            </MenuItem>
            <Divider
              sx={{ color: "#DBDBDB", height: "2px !important" }}
              variant="middle"
            />
            <div className="menuItemDiv">
              <MenuItem
                className={openFavorite ? "activeItem" : "NavMenuItems"}
                style={{ width: "100%" }}
                onClick={() => setOpenFavorite(!openFavorite)}
              >
                <div className="menuItemSubDiv">
                  <ListItemIcon>
                    {openFavorite ? <FavoriteColor /> : <Favorite />}
                  </ListItemIcon>
                  Favorite
                </div>
                <div className="nextIconDropDown">
                  {openFavorite ? (
                    <KeyboardArrowDownIcon />
                  ) : (
                    <img src={nextIconDropDown} />
                  )}
                </div>
              </MenuItem>
            </div>
            {openFavorite && (
              <div style={{ paddingLeft: "5%" }}>
                <MenuItem
                  className={
                    window.location.pathname === "/favoritestores"
                      ? "activeItem"
                      : "NavMenuItems"
                  }
                  onClick={handleFavoriteStores}
                >
                  <ListItemIcon>
                    {window.location.pathname === "/favoritestores" ? (
                      <StoresColor />
                    ) : (
                      <Stores />
                    )}
                  </ListItemIcon>
                  Stores
                </MenuItem>
                <MenuItem
                  className={
                    window.location.pathname === "/favoritesales"
                      ? "activeItem"
                      : "NavMenuItems"
                  }
                  onClick={handleFavoriteSales}
                >
                  <ListItemIcon>
                    {window.location.pathname === "/favoritesales" ? (
                      <SalesColor />
                    ) : (
                      <Sales />
                    )}
                  </ListItemIcon>
                  Sales
                </MenuItem>
              </div>
            )}
            <MenuItem
              className={
                window.location.pathname === "/notification"
                  ? "activeItem"
                  : "NavMenuItems"
              }
              onClick={handleNotification}
            >
              <ListItemIcon>
                {window.location.pathname === "/notification" ? (
                  <NotificationColor />
                ) : (
                  <Notification />
                )}
              </ListItemIcon>
              Notification
            </MenuItem>

            <Divider
              sx={{ color: "#DBDBDB", height: "2px !important" }}
              variant="middle"
            />
            <MenuItem
              className={
                window.location.pathname === "/termsandconditions"
                  ? "activeItem"
                  : "NavMenuItems"
              }
              onClick={handleTermsandConditions}
            >
              <ListItemIcon>
                {window.location.pathname === "/termsandconditions" ? (
                  <TermsColor fontSize="small" />
                ) : (
                  <Terms fontSize="small" />
                )}
              </ListItemIcon>
              Terms and Conditions
            </MenuItem>
            <MenuItem
              className={
                window.location.pathname === "/privacy"
                  ? "activeItem"
                  : "NavMenuItems"
              }
              onClick={handlePrivacyPolicy}
            >
              <ListItemIcon>
                {window.location.pathname === "/privacy" ? (
                  <PrivacyColor fontSize="small" />
                ) : (
                  <Privacy fontSize="small" />
                )}
              </ListItemIcon>
              Privacy Policy
            </MenuItem>
            <Divider
              sx={{ color: "#DBDBDB", height: "2px !important" }}
              variant="middle"
            />
            <MenuItem className="NavMenuItems" onClick={handleLogout}>
              <ListItemIcon>
                <SignOut fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </Menu>
        </>
      ) : (
        ""
      )}
    </>
  );
}

export default Navbars;
