import React from 'react';

import LLSketch from '../components/LinkedList/LLStekch';
import Explanation from '../components/Explanation';

import {Button, ButtonGroup, FormControl, Alert} from 'react-bootstrap';

const LinkedList = () => {

    let value = undefined;

    const [SLList, updateSLList] = React.useState([]);
    const [DLList, updateDLList] = React.useState([]);

    const SLLPushValue = () => {
        if (value !== undefined && value !== '') {
            let newSLList = [...SLList];
            newSLList.push(value);
            updateSLList(newSLList);
            flush();
        }
    };

    const DLLPushValue = () => {
        if (value !== undefined && value !== '') {
            let newDLList = [...DLList];
            newDLList.push(value);
            updateDLList(newDLList);
            flush();
        }
    };

    const SLLPopValue = () => {
        if (value !== undefined && value !== '' && value < SLList.length) {
            let newSLList = [];
            for (let i in SLList) {
                if (i === value) {
                    // Ignore
                } else {
                    newSLList.push(SLList[i]);
                }
            }
            updateSLList(newSLList);
        }
        flush();
    };

    const DLLPopValue = () => {
        if (value !== undefined && value !== '' && value < DLList.length) {
            let newDLList = [];
            for (let i in DLList) {
                if (i === value) {
                    // Ignore
                } else {
                    newDLList.push(DLList[i]);
                }
            }
            updateDLList(newDLList);
        }
        flush();
    };

    const resetSLL = () => {
        updateSLList([]);
    };

    const resetDLL = () => {
        updateDLList([]);
    };

    const flush = () => {
        document.getElementById('textField1').value = "";
        document.getElementById('textField2').value = "";
    };

    return (
        <React.Fragment>
            <div className="container">
                <Explanation name={"Linked-List"} type="SLL" isSketchAvailable={true}/>
            </div>
            <div className="d-flex flex-wrap justify-content-center">
                <Alert variant="success">Enter values to add Or Enter Index of the value to remove from List.</Alert>
            </div>
            <div className="d-flex m-3 flex-wrap justify-content-around">
                <ButtonGroup>
                    <FormControl id={'textField1'} type={"text"} placeholder={"Enter a value to Add!"}
                                 onChange={(e) => (value = e.target.value)}/>
                    <Button className="btn" variant="outline-primary" onClick={SLLPushValue}>Add</Button>
                    <Button className="btn" variant="outline-danger" onClick={SLLPopValue}>Remove</Button>
                    <Button className="btn" variant="outline-info" onClick={resetSLL}>Reset</Button>
                </ButtonGroup>
            </div>
            <div className="row m-2">
                {SLList.map((val, key) => (
                    <LLSketch type={"SLL"} value={val} key={key}/>
                ))}
            </div>
            <hr/>
            <div className="container">
                <Explanation name={"Doubly-Linked-List"} type={"DLL"} isSketchAvailable={true}/>
            </div>
            <div className="d-flex m-3 flex-wrap justify-content-around">
                <ButtonGroup>
                    <FormControl id={'textField2'} type={"text"} placeholder={"Enter a value to Add!"}
                                 onChange={(e) => (value = e.target.value)}/>
                    <Button className="btn" variant="outline-primary" onClick={DLLPushValue}>Add</Button>
                    <Button className="btn" variant="outline-danger" onClick={DLLPopValue}>Remove</Button>
                    <Button className="btn" variant="outline-info" onClick={resetDLL}>Reset</Button>
                </ButtonGroup>
            </div>
            <div className="row m-2">
                {DLList.map((val, key) => (
                    <LLSketch type={"DLL"} value={val} key={key}/>
                ))}
            </div>
        </React.Fragment>
    );
};

export default LinkedList;