import React from 'react'
import { Container, Nav, NavDropdown, Navbar, Form, FormControl } from 'react-bootstrap';
import Logo from '../../assets/Logo.svg';
import navigation from '../../assets/navigation.svg';
import searchicon from '../../assets/searchicon.svg';
import Line1 from '../../assets/Line1.svg';
import pakistanflag from '../../assets/pakistanflag.svg';
import user from '../../assets/user.svg'
function Navbars() {
    return (
        <div className="navbars">
            <Navbar bg="light" expand="lg">
                <Container fluid>

                    <Navbar.Brand href="#">
                        <img src={Logo} />
                        AdZone</Navbar.Brand>

                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >
                            <Nav.Link href="#action1">
                                <div className="location">

                                    <img src={navigation} />
                                    <p className="noAccess">No access <br /><span>
                                        <a href="">Set Location</a></span> </p>
                                </div>
                            </Nav.Link>


                            <Nav.Link>
                                <div className="searchsection">

                                    <Form className="d-flex searchBar">
                                        <NavDropdown className="dropdown" title="All" id="navbarScrollingDropdown">
                                            <NavDropdown.Item href="#action3">Sales</NavDropdown.Item>



                                        </NavDropdown>
                                        <img src={Line1} />
                                        <FormControl className="searchBar1"
                                            type="search"
                                            placeholder="Search Ads and Stores"
                                            aria-label="Search" />
                                        <img className="searchicon" src={searchicon} />
                                    </Form>

                                </div>

                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                    <Nav.Link>
                        <img src={pakistanflag} />
                    </Nav.Link>
                    <Nav.Link>
                        <div className="navbaruser">
                            <img src={user} />
                            <p className="noAccess">Hello! <br /><span>
                                <a href="">Login/Resgiter</a></span> </p>
                        </div>
                    </Nav.Link>


                </Container>
            </Navbar>



















            <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
                <Container>
                    <Navbar.Brand href="#home">  <img src={Logo} />
                        AdZone</Navbar.Brand>


                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#pricing">
                                <Form className="d-flex searchBar">
                                    <NavDropdown className="dropdown" title="All" id="navbarScrollingDropdown">
                                        <NavDropdown.Item href="#action3">Sales</NavDropdown.Item>



                                    </NavDropdown>
                                    <img src={Line1} />
                                    <FormControl className="searchBar1"
                                        type="search"
                                        placeholder="Search Ads and Stores"
                                        aria-label="Search" />
                                    <img className="searchicon" src={searchicon} />
                                </Form>

                            </Nav.Link>

                        </Nav>
                        <Nav>
                            <Nav.Link href="#deets"> <img src={pakistanflag} /></Nav.Link>
                            <Nav.Link eventKey={2} href="#memes">
                                <img src={user} />
                                <p className="noAccess">Hello! <br /><span>
                                    <a href="">Login/Resgiter</a></span> </p>
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default Navbars;