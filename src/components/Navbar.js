import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from "react-bootstrap/Nav";
import NavDropdown from 'react-bootstrap/NavDropdown';

import { NavLink } from 'react-router-dom';

const NavBar = () => {
    return (
        <Navbar sticky="top" bg="dark" variant="dark" expand="md">
            <Navbar.Brand href="#home" style={{fontFamily: "'Satisfy', 'cursive'", fontSize : "20px"}}>DSAvisually</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse className="justify-content-end" id="basic-navbar-nav">
                <Nav className="justify-content-end">
                    <NavLink className="nav-link" exact to="/" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>LinkedList</NavLink>
                    <NavLink className="nav-link" to="/stack" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Stack</NavLink>
                    <NavLink className="nav-link" to="/queue" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Queue</NavLink>
                    <NavLink className="nav-link" to="/bst" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Binary Tree</NavLink>
                    <NavLink className="nav-link" to="/gt" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Graph Theory</NavLink>
                    <NavLink className="nav-link" to="/heaps" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Heaps</NavLink>
                    <NavDropdown title="Sorting Algorithms" id="collasible-nav-dropdown">
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/bubbleSort" activeClassName="active">Bubble Sort</NavLink>
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/selectionSort" activeClassName="active">Selection Sort</NavLink>
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/insertionSort" activeClassName="active">Insertion Sort</NavLink>
                        <NavDropdown.Divider/>
                        <NavLink className="dropdown-item" to="/quickSort" activeClassName="active">Quick Sort</NavLink>
                        <NavDropdown.Divider/>
                    </NavDropdown>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
};

export default NavBar;