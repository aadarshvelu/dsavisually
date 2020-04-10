import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from "react-bootstrap/Nav";
import NavDropdown from 'react-bootstrap/NavDropdown';

import {NavLink, Link} from 'react-router-dom';

const NavBar = () => {
    return (
        <Navbar sticky="top" bg="dark" variant="dark" expand="md">
            <Navbar.Brand href="#home">DsVisually</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse className="justify-content-center" id="basic-navbar-nav">
                <Nav className="justify-content-end">
                    <NavLink className="nav-link" exact to="/" activeClassName="active">Introduction</NavLink>
                    <NavLink className="nav-link" exact to="/LL" activeClassName="active">LinkedList</NavLink>
                    <NavLink className="nav-link" to="/stack" activeClassName="active">Stack</NavLink>
                    <NavLink className="nav-link" to="/queue" activeClassName="active">Queue</NavLink>
                    <NavLink className="nav-link" to="/bst" activeClassName="active">Binary Tree</NavLink>
                    <NavLink className="nav-link" to="/gt" activeClassName="active">Graph Theory</NavLink>
                    <NavDropdown title="Sorting" id="collasible-nav-dropdown">
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/bubbleSort" activeClassName="active">Bubble
                            Sort</NavLink>
                        <NavDropdown.Divider/>
                    </NavDropdown>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
};

export default NavBar;