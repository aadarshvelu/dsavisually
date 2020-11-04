import React from 'react';

import Explanation from "../components/Explanation";
import StackSketch from "../components/Stack/StackSketch";

import { FormControl } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";

import animateBtnVariant from "../components/Animations/ButtonGrpVariants";
import animateExplanationVariant from "../components/Animations/ExplanationVariants";
import animateInputVariant from '../components/Animations/InputBoxVariants';

const Stack = () => {

    let value = undefined;

    const [list, updateList] = React.useState([]);

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            pushValue()
        }
    }

    const pushValue = () => {
        if (value !== undefined && value !== '') {
            updateList([...list, value ]);
            flush();
        }
    };

    const popValue = () => {
        updateList([...list.slice(0, list.length-1)]);
        flush();
    };

    const reset = () => {
        updateList([]);
    };

    const flush = () => {
        document.getElementById('textField').value = "";
    };

    return (
        <React.Fragment>
            <div className="container">
                <motion.div className="pt-3" variants={animateExplanationVariant}  initial="initial" whileHover="hover" animate="animate" style={{ marginTop: '20px' }}>
                    <Explanation name={"Stack"} type={"stack"} isSketchAvailable={true}/>
                </motion.div>
                <motion.div variants={animateInputVariant} initial="initial"  animate="animate" style={{ marginTop: '50px' }}>
                    <div className="d-flex m-3 flex-wrap justify-content-around">
                        <div className="form-inline">
                            <FormControl id={'textField'}   type={"text"} placeholder={"Enter a value to push!"}
                                         onChange={(e) => (value = e.target.value)} onKeyDown={onSubmit}/>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-success"  onClick={pushValue}>Push
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-danger" onClick={popValue}>Pop
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-info" onClick={reset}>Reset
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
                    <div className="d-flex flex-column-reverse">
                        <AnimatePresence>
                            {list.map((elem, key) => (
                                <motion.div key={key} transition={{ ease: 'easeOut', duration: 1 }} exit={{ x: (key % 2 === 1) ? '-100vw' : '100vw' }}>
                                    <StackSketch value={elem} key={key} index={key}/>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
            </div>
        </React.Fragment>
    );
};

export default Stack;