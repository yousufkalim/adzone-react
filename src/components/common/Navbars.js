import React from 'react'
import { Container, Nav, NavDropdown, Navbar, Form, FormControl } from 'react-bootstrap';
import Logo from '../../assets/Logo.svg';
import navigation from '../../assets/navigation.svg';
import searchicon from '../../assets/searchicon.svg';
import Line1 from '../../assets/Line1.svg';
import pakistanflag from '../../assets/pakistanflag.svg';
import user from '../../assets/user.svg';
import flagicon from '../../assets/flagicon.svg';
function Navbars() {
    return (
        // <div className="navbars">
        //     <Navbar bg="light" expand="lg">
        //         <Container>
        //             <Navbar.Brand href="#">
        //                 <img src={Logo} />
        //                 <span className='logotext'>AdZone</span></Navbar.Brand>
        //             <Navbar.Toggle aria-controls="navbarScroll" />
        //             <Navbar.Collapse id="navbarScroll">
        //                 <Nav
        //                     className="me-auto my-2 my-lg-0"
        //                     style={{ maxHeight: '100px' }}
        //                     navbarScroll>
        //                     <Nav.Link>
        //                         <img className="navimg" src={navigation} />
        //                     </Nav.Link>
        //                     <Nav.Link>
        //                         <span className='noAccess'>No Access</span> <br />
        //                         <span className='setLocation'> <a href=''> Set Location </a></span>
        //                     </Nav.Link>
        //                 </Nav>



        //                 <Nav.Link>
        //                     <div className="searchsection">
        //                         <Form className="d-flex searchBar">
        //                             <NavDropdown className="dropdown" title="All" id="navbarScrollingDropdown">

        //                             </NavDropdown>
        //                             <img src={Line1} />
        //                             <FormControl className="searchBar1"
        //                                 type="search"
        //                                 placeholder="Search Sales and Stores"
        //                                 aria-label="Search" />
        //                             <img className="searchicon" src={searchicon} />
        //                         </Form>
        //                     </div>
        //                 </Nav.Link>

        //                 <Nav.Link>
        //                     <img src={pakistanflag} />

        //                 </Nav.Link>
        //                 <div>
        //                     <Nav.Link>
        //                         <img src={user} />
        //                     </Nav.Link>
        //                     <Nav.Link>
        //                         <p className='user1'>Hello!
        //                             <br />
        //                             <a href="" className='loginCss'>Login/</a>
        //                             <a href="" className='registerCss'>Register</a>
        //                         </p>
        //                     </Nav.Link>
        //                 </div>
        //             </Navbar.Collapse>
        //         </Container>
        //     </Navbar>
        // </div>
        <div className='main'>
            <div style={{ width: '22%', display: 'flex', justifyContent: 'space-between' }}>
                <div className='logo'>
                    <img src={Logo} />
                    <div className='logotext'>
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
            <div className='searchBar'>
                <Form className="d-flex">
                    <NavDropdown className="dropdown" title="All" id="navbarScrollingDropdown">

                    </NavDropdown>
                    <img src={Line1} />
                    <FormControl className="searchBar1"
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
                <img src={user} />&nbsp;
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