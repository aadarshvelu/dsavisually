import React from 'react';

import LLSketch from './LLStekch';

import {ButtonGroup, Form} from 'react-bootstrap';

import {motion} from 'framer-motion';

/* Animations  */
import animateBtnVariant from '../Animations/ButtonGrpVariants';

const SLList = () => {

    const [SLList, updateSLList] = React.useState([]);

    const [SLListAddressList, updateAddressList] = React.useState([]);

    const inputRef = React.useRef(null)

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            SLLPushValue()
        }
    }

    const SLLPushValue = () => {
        if (inputRef.current.value !== undefined && inputRef.current.value !== '') {
            updateSLList([...SLList, inputRef.current.value]);
            updateAddressList([...SLListAddressList, Math.random().toString(36).substring(7)])
        }
        flush();
    };

    const SLLPopValue = () => {
        if (inputRef.current.value !== undefined && inputRef.current.value !== '' && inputRef.current.value < SLList.length) {
            updateSLList([...SLList.filter((value, index) => {
                return parseInt(inputRef.current.value) !== index
            })]);
            updateAddressList([...SLListAddressList.filter((value, index) => {
                return parseInt(inputRef.current.value) !== index
            })]);
        }
        flush();
    };

    const resetSLL = () => {
        updateSLList([]);
        updateAddressList([]);
    };

    const flush = () => {
        inputRef.current.value = "";
    };

    return (
        <React.Fragment>
            <div className="d-flex m-3 flex-wrap justify-content-around">
                <div className="form-inline">
                    <Form.Control type={"text"} ref={inputRef} style={{ width: '200px' }} placeholder={"Enter a value to Enqueue!"}
                                  onKeyDown={onSubmit}/>
                    <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                   whileHover="hover" className="btn btn-success" onClick={SLLPushValue}>Add
                    </motion.button>
                    <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                   whileHover="hover" className="btn btn-danger" onClick={SLLPopValue}>Remove
                    </motion.button>
                    <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                   whileHover="hover" className="btn btn-info" onClick={resetSLL}>Reset
                    </motion.button>
                </div>
            </div>
            <div className="row m-2">
                {SLList.map((val, key) => (
                    <LLSketch type={"SLL"} value={val} index={key} object={SLListAddressList} key={key}/>
                ))}
            </div>
            <hr/>
        </React.Fragment>
    );
};

export default SLList;