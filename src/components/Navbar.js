import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from "react-bootstrap/Nav";
import NavDropdown from 'react-bootstrap/NavDropdown';

import {NavLink, Link} from 'react-router-dom';

const NavBar = () => {
    return (
        <Navbar sticky="top" bg="dark" variant="dark" expand="md">
            <Navbar.Brand href="#home" style={{fontFamily: "'Satisfy', 'cursive'", fontSize : "20px"}}>DSvisually</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse className="justify-content-end" id="basic-navbar-nav">
                <Nav className="justify-content-end">
                    {/* TODO: V2 Release! */}
                    {/* <NavLink className="nav-link" exact to="/" activeClassName="active">Introduction</NavLink> */}
                    <NavLink className="nav-link" exact to="/DsVisually/" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>LinkedList</NavLink>
                    <NavLink className="nav-link" to="/DsVisually/stack" activeClassName="active"style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Stack</NavLink>
                    <NavLink className="nav-link" to="/DsVisually/queue" activeClassName="active"style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Queue</NavLink>
                    <NavLink className="nav-link" to="/DsVisually/bst" activeClassName="active"style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Binary Tree</NavLink>
                    <NavLink className="nav-link" to="/DsVisually/gt" activeClassName="active"style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Graph Theory</NavLink>
                    <NavLink className="nav-link" to="/DsVisually/heaps" activeClassName="active"style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Heaps</NavLink>
                    {/* TODO: V2 Release! */}
                    {/* <NavDropdown title="Sorting Algorithms" id="collasible-nav-dropdown">
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/bubbleSort" activeClassName="active">Bubble Sort</NavLink>
                        <NavDropdown.Divider/>
                    </NavDropdown> */}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
};

export default NavBar;