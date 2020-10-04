import React from 'react';

import {Badge} from 'react-bootstrap';

import {FiArrowUpRight} from 'react-icons/fi';

import {FiArrowUpLeft} from 'react-icons/fi';

import { AnimatePresence, motion } from "framer-motion";

const sketch = (props) => {

    const treeVariants = {
        initial: {
            y: '-50vw'
        },
        hover: {
            scale: 1.5,
        },
        animate: {
            y: 0,
            transition: {
                type: 'spring',
            }
        },
        exit: {
            y: '50vw',
        }
    }

    return (
        <React.Fragment>
            <AnimatePresence>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="d-flex flex-wrap justify-content-center">
                                { props.list[0] &&
                                <motion.h3 key={1} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} >
                                    <Badge pill variant="danger">{props.list[0]}</Badge>
                                </motion.h3>
                                }
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-end">
                                {/*{props.list[1] && <FiArrowUpRight size={'20px'}/>}*/}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-start">
                                {/*{props.list[2] && <FiArrowUpLeft size={'20px'}/>}*/}
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-end">
                                {props.list[1] && <motion.h3 key={2} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="warning">{props.list[1]}</Badge></motion.h3>}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-start">
                                {props.list[2] && <motion.h3 key={3} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="info">{props.list[2]}</Badge></motion.h3>}
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col col-lg-5">
                            <div className="d-flex flex-wrap justify-content-end">
                                {/*{props.list[3] && <FiArrowUpRight size={'20px'}/>}*/}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-end">
                                {/*{props.list[4] && <FiArrowUpLeft size={'20px'} />}*/}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-start">
                                {/*{props.list[5] && <FiArrowUpRight size={'20px'}/>}*/}
                            </div>
                        </div>
                        <div className="col col-lg-5">
                            {/*{props.list[6] && <FiArrowUpLeft size={'20px'}/>}*/}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col col-xl-5">
                            <div className="d-flex flex-wrap justify-content-end">
                                {props.list[3] && <motion.h3 key={4} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="warning">{props.list[3]}</Badge></motion.h3>}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-end">
                                {props.list[4] && <motion.h3 key={5} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="info">{props.list[4]}</Badge></motion.h3>}
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex flex-wrap justify-content-start">
                                {props.list[5] && <motion.h3 key={6} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="warning">{props.list[5]}</Badge></motion.h3>}
                            </div>
                        </div>
                        <div className="col col-xl-5">
                            {props.list[6] && <motion.h3 key={7} variants={treeVariants} initial={"initial"} animate={"animate"} whileHover={"hover"} exit={"exit"} ><Badge pill variant="info">{props.list[6]}</Badge></motion.h3>}
                        </div>
                    </div>
                </div>
            </AnimatePresence>
        </React.Fragment>
    )

};

export default sketch;