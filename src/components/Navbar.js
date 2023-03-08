import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from "react-bootstrap/Nav";
import NavDropdown from 'react-bootstrap/NavDropdown';

import { NavLink } from 'react-router-dom';

import { motion } from 'framer-motion';

import animateNavBarVariant from './Animations/NavBarVariants';

import animateRouteVariant from './Animations/RouteVariants';

const NavBar = () => {
    return (
        <motion.div variants={animateNavBarVariant} initial="initial" animate="animate">
            <Navbar sticky="top" bg="dark" variant="dark" expand="md">
            <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={1}>
                <Navbar.Brand style={{fontFamily: "'Satisfy', 'cursive'", fontSize : "20px"}}>DSAvisually</Navbar.Brand>
            </motion.div>
            <Navbar.Toggle aria-controls="basic-navbar-nav"/>
            <Navbar.Collapse className="justify-content-end" id="basic-navbar-nav">
                <Nav className="justify-content-end pr-6 pl-3">
                    <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" exact to="/" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>LinkedList</NavLink>
                    </motion.div>
                    <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" to="/stack" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Stack</NavLink>
                    </motion.div>
                    <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" to="/queue" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Queue</NavLink>
                    </motion.div>
                    <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" to="/bst" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Binary Tree</NavLink>
                    </motion.div>
                    <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" to="/gt" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Graph Theory</NavLink>
                    </motion.div>
                    {/* <motion.div variants={animateRouteVariant} whileTap="tap" whileHover="hover" animate="animate">
                        <NavLink className="nav-link" to="/heaps" activeClassName="active" style={{fontFamily: "'Pragati Narrow', sans-serif", fontSize : "20px"}}>Heaps</NavLink>
                    </motion.div>
                    <motion.div>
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
                    </motion.div> */}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
        </motion.div>
    );
};

export default NavBar;