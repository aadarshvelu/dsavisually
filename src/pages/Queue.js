import React from 'react';
import Explanation from "../components/Explanation";
import {Button, ButtonGroup, Form, FormControl} from "react-bootstrap";
import QueueSketch from "../components/Queue/QueueSketch";
import {AnimatePresence, motion} from "framer-motion";
import animateBtnVariant from "../components/Animations/ButtonGrpVariants";
import animateExplanationVariant from "../components/Animations/ExplanationVariants";
import animateInputVariant from '../components/Animations/InputBoxVariants';

const Queue = () => {

    let [list, updateList] = React.useState([]);

    const inputRef = React.useRef(null)

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            pushValue()
        }
    }

    const pushValue = () => {
        if (inputRef.current.value !== undefined && inputRef.current.value !== '') {
            updateList([...list, inputRef.current.value]);
            flush();
        }
    };

    const popValue = () => {
        updateList([...list.slice(1, list.length)]);
        flush();
    };

    const reset = () => {
        updateList([]);
    };

    const flush = () => {
        inputRef.current.value = "";
    };

    return (
        <React.Fragment>
            <div className="container">
                <motion.div className="pt-3" variants={animateExplanationVariant}  initial="initial" whileHover="hover" animate="animate" style={{ marginTop: '20px' }}>
                    <Explanation name={"Queue"} type={"queue"} isSketchAvailable={true}/>
                </motion.div>
                <motion.div variants={animateInputVariant} initial="initial"  animate="animate" style={{ marginTop: '50px' }}>
                    <div className="d-flex m-3 flex-wrap justify-content-around">
                        <div className="form-inline">
                            <Form.Control id={'textField'} type={"text"} ref={inputRef} placeholder={"Enter a value to Enqueue!"} style={{ width: '200px' }} onKeyDown={onSubmit}/>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-success"  onClick={pushValue}>Enqueue
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-danger" onClick={popValue}>Dequeue
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-info" onClick={reset}>Reset
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
                <div className="row mt-5">
                    <AnimatePresence exitBeforeEnter initial={false}>
                        {list.map((elem, key) => (
                            <motion.div key={key} exit={{ x: '-100vw' }}>
                                <QueueSketch value={elem} key={key} index={key}/>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </React.Fragment>
    )

};

export default Queue;