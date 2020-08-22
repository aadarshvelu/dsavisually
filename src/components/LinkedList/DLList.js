import React from 'react';

import LLSketch from './LLStekch';

import {Form} from 'react-bootstrap';

import {motion} from 'framer-motion';

/* Animations */
import animateBtnVariant from '../Animations/ButtonGrpVariants';

const DLList = () => {

    const [DLList, updateDLList] = React.useState([]);

    const [DLListAddressList, updateAddressList] = React.useState([]);

    const inputRef = React.useRef(null)

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            DLLPushValue()
        }
    }

    const DLLPushValue = () => {
        if (inputRef.current.value !== undefined && inputRef.current.value !== '') {
            updateDLList([...DLList, inputRef.current.value]);
            updateAddressList([...DLListAddressList, Math.random().toString(36).substring(7)])
        }
        flush();
    };

    const DLLPopValue = () => {
        if (inputRef.current.value !== undefined && inputRef.current.value !== '' && inputRef.current.value < DLList.length) {
            updateDLList([...DLList.filter((value, index) => {
                return parseInt(inputRef.current.value) !== index
            })]);
            updateAddressList([...DLListAddressList.filter((value, index) => {
                return parseInt(inputRef.current.value) !== index
            })]);
        }
        flush();
    };

    const resetDLL = () => {
        updateDLList([]);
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
                                   whileHover="hover" className="btn btn-success" onClick={DLLPushValue}>Add
                    </motion.button>
                    <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                   whileHover="hover" className="btn btn-danger" onClick={DLLPopValue}>Remove
                    </motion.button>
                    <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                   whileHover="hover" className="btn btn-info" onClick={resetDLL}>Reset
                    </motion.button>
                </div>
            </div>
            <div className="row m-2">
                {DLList.map((val, key) => (
                    <LLSketch type={"DLL"} value={val} index={key} object={DLListAddressList} key={key}/>
                ))}
            </div>
        </React.Fragment>
    );
}

export default DLList;