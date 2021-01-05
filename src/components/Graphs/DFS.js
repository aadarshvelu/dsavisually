import React from 'react';
import { Badge, Form, Table, Alert } from "react-bootstrap";
import StackSketch from "../Stack/StackSketch";

import 'react-bootstrap-range-slider/dist/react-bootstrap-range-slider.css';
import RangeSlider from 'react-bootstrap-range-slider';
import Switch from 'react-ios-switch';

/* Animations  */
import { motion, AnimatePresence } from 'framer-motion';
import animateBtnVariant from '../Animations/ButtonGrpVariants';

const DFS = () => {

    let textFieldValue;

    const [pointerDOM, updatePointer] = React.useState(0);

    const [stackDOM, updateStack] = React.useState([]);

    const [visitedArrayDOM, updateVisitedArray] = React.useState([0, 0, 0, 0, 0, 0]);

    const [consoleDOM, updateConsole] = React.useState([]);

    const [isStarted, updateStarted] = React.useState(false);

    const [executationSpeed, updateExecutationSpeed] = React.useState(100)

    const [isAutomaticExecutation, updateTransimission] = React.useState(true)

    let pointer = 0, visitedArray = [0, 0, 0, 0, 0, 0], stack = [];

    const arr = [1, 2, 5, 6, 9, 10];

    const adjacencyMap = new Map(
        [
            [1, [5, 9]],
            [2, [6, 9, 10]],
            [5, [1, 10]],
            [6, [2, 9]],
            [9, [1, 2, 6]],
            [10, [2, 5]]
        ]
    );

    const inputRef = React.useRef(null)

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            checkTheInput()
        }
    }

    const checkTheInput = () => {
        let list = [...arr];
        for (let i = 0;i < list.length;i++) {
            if (list[i] === parseInt(textFieldValue)) {
                startDFS();
                break;
            }
        }
    }

    const getTime = () => {
        switch(parseInt(executationSpeed)) {
            case 100: 
                return 3000
            case 50:
                return 4000
            case 0:
                return 5000
            default:
                return 3000
        }
    }

    const getToolTip = (label) => {
        switch (parseInt(label)) {
            case 100: 
                return 'Delay 3sec'
            case 50:
                return 'Delay 4sec'
            case 0:
                return 'Delay 5sec'
            default:
                return 'Delay 3sec'
        }
    }

    React.useEffect(() => {
        setTimeout(() => {
            if (stackDOM.length > 0) {
                DFS(stackDOM[stackDOM.length - 1]);
            }
        }, getTime());
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visitedArrayDOM]);

    const push = (val) => {
        let newStack = [...stack];
        newStack.push(val);
        stack = newStack;
    };

    const peek = () => {
        return stack[stack.length - 1];
    };

    const pop = () => {
        let newStack = [];
        for (let i = 0; i < stack.length - 1; i++) {
            newStack[i] = stack[i];
        }
        stack = newStack;
    };

    function DFS(val) {
        stack = [...stackDOM];
        stack = stack.reverse();
        visitedArray = [...visitedArrayDOM];
        pointer = pointerDOM;
        if (!isNaN(val)) {
            pointer = peek();
            if (hasVisited(pointer)) {
                pop();
                rePaintDOM();
            } else {
                pushAndMarkAsVisited(pointer);
                rePaintDOM();
            }
        }
    }

    const rePaintDOM = () => {
        updatePointer(pointer);
        updateStack(stack.reverse());
        updateVisitedArray(visitedArray);
    };

    const hadVisited = (val) => {
        let newVisArr = [...visitedArray];
        newVisArr[arr.indexOf(val)] = 1;
        visitedArray = newVisArr;
    };

    const hasVisited = (key) => {
        let values = adjacencyMap.get(key);
        for (let i = 0; i < values.length; i++) {
            if (visitedArray[arr.indexOf(values[i])] === 0) {
                return false;
            }
        }
        return true;
    };

    const pushAndMarkAsVisited = (key) => {
        let values = adjacencyMap.get(key);
        for (let i = 0; i < values.length; i++) {
            if (visitedArray[arr.indexOf(values[i])] === 0) {
                hadVisited(values[i]);
                push(values[i]);
                updateConsole([...consoleDOM, values[i]]);
                console.log(values[i]);
                return;
            }
        }
    };

    const flush = () => {
        inputRef.current.value = ""
        updateStack([]);
        updateVisitedArray([0, 0, 0, 0, 0, 0]);
        updatePointer(0);
        updateConsole([]);
        updateStarted(false);
        console.clear();
    };

    const startDFS = () => {
        updateStarted(true);
        push(parseInt(textFieldValue));
        hadVisited(parseInt(textFieldValue));
        pointer = parseInt(textFieldValue);
        updateConsole([...consoleDOM, textFieldValue]);
        rePaintDOM();
    };

    return (
        <React.Fragment>
          <h2 style={{ fontSize: '40px' }}><span className="badge badge-success">DFS : </span></h2>
            <div className="d-flex flex-wrap justify-content-center">
               <div className={"controls"} variant='dark'>
                    <div className="col-sm-12 col-lg-5 justify-content-sm-center align-self-center">
                         <div className="d-flex justify-content-lg-start justify-content-md-center justify-content-sm-center">
                             <p className="mr-3 pt-2">Manual</p>
                                 <motion.div whileHover={{ scale: 1.1 }} transiton={{ ease: 'back-out', duration: 1 }}>
                                    <Switch className={"mt-2"} checked={isAutomaticExecutation} onChange={checked => updateTransimission(checked)} />
                                 </motion.div>
                             <p className="ml-3 pt-2">Auto</p>
                         </div>
                     </div>
                     <div className="col-sm-12 col-lg-7 d-flex align-items-center justify-content-start justify-content-md-center justify-content-sm-center">
                         <p className="mr-3 text-nowrap pt-2">Speed Of Execution : </p>
                         <motion.div whileHover={{ scale: 1.1 }} transiton={{ ease: 'back-out', duration: 1 }}>
                            <RangeSlider value={executationSpeed} variant={'dark'} step={50} tooltipPlacement={'top'} tooltip={'auto'} tooltipLabel={label => getToolTip(label)} onChange={changeEvent => updateExecutationSpeed(changeEvent.target.value)} />
                         </motion.div>
                     </div>
                 </div>
            </div>
            <div className="row">
                <div className="col-8">
                    <div className="Visited-Array">
                        <div className="d-flex flex-wrap">
                            <Table striped bordered hover responsive variant="dark">
                                <thead>
                                <th>Values</th>
                                <th><h1><Badge variant={'danger'}>1</Badge></h1></th>
                                <th><h1><Badge variant={'danger'}>2</Badge></h1></th>
                                <th><h1><Badge variant={'danger'}>5</Badge></h1></th>
                                <th><h1><Badge variant={'danger'}>6</Badge></h1></th>
                                <th><h1><Badge variant={'danger'}>9</Badge></h1></th>
                                <th><h1><Badge variant={'danger'}>10</Badge></h1></th>
                                </thead>
                                <tbody>
                                <th>Visited</th>
                                {visitedArrayDOM.map(item =>
                                    <td><h1><Badge variant={'warning'}>{item}</Badge></h1></td>
                                )}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                </div>
                <div className="col-4">
                    <p style={{fontSize: "30px", textAlign: "center"}}><Badge variant={"info"} pill>Stack : </Badge></p>
                    <AnimatePresence>
                            {stackDOM.map((elem, key) => (
                                <motion.div key={key} transition={{ ease: 'easeOut', duration: 1 }} exit={{ x: (key % 2 === 1) ? '-100vw' : '100vw' }}>
                                    <StackSketch value={elem} key={key} index={key}/>
                                </motion.div>
                            ))}
                    </AnimatePresence>
                </div>
            </div>
            <div className="row d-flex flex-wrap justify-content-center">
                        <Alert variant={"success"}>DFS
                            : {(consoleDOM.length !== 0) ? consoleDOM.map(item => ("  " + item)) : null}</Alert>
                    </div>
                    <div className="row">
                        <p style={{fontSize: "30px"}}>Pointer : </p>
                        <h2 style={{paddingLeft: "10px"}}><Badge variant={"dark"}>{pointerDOM}</Badge></h2>
            </div>
            <div className="d-flex flex-wrap justify-content-center">
                <div className="form-inline">
                            <Form.Control type={"text"} ref={inputRef} placeholder={"Enter a value to Start DFS!"}
                                          onKeyDown={onSubmit} onChange={(e) => (textFieldValue = e.target.value)}/>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-success" onClick={checkTheInput} disabled={isStarted}>Start
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-danger" onClick={flush}>Reset
                            </motion.button>
                </div>
            </div>
            <div style={{ marginBottom: '200px' }} />
         </React.Fragment>
    )

};

export default DFS;