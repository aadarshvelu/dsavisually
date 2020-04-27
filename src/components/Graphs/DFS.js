import React from 'react';
import {Badge, ButtonGroup, FormControl, Table, Alert} from "react-bootstrap";
import StackSketch from "../Stack/StackSketch";

const DFS = () => {

    let textFieldValue;

    const [pointerDOM, updatePointer] = React.useState(0);

    const [stackDOM, updateStack] = React.useState([]);

    const [visitedArrayDOM, updateVisitedArray] = React.useState([0, 0, 0, 0, 0, 0]);

    const [consoleDOM, updateConsole] = React.useState([]);

    const [isStarted, updateStarted] = React.useState(false);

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

    const checkTheInput = () => {
        let list = [...arr];
        for (let i = 0;i < list.length;i++) {
            if (list[i] === parseInt(textFieldValue)) {
                startDFS();
                break;
            }
        }
    }

    React.useEffect(() => {
        setTimeout(() => {
            if (stackDOM.length > 0) {
                DFS(stackDOM[stackDOM.length - 1]);
            }
        }, 4000);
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
        document.getElementById('textField2').value = "";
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
            <p style={{fontSize: "30px"}}>DFS : </p>
            <div className="row">
                <div className="col">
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
                    <div className="row d-flex flex-wrap justify-content-center">
                        <Alert variant={"success"}>DFS
                            : {(consoleDOM.length !== 0) ? consoleDOM.map(item => ("  " + item)) : null}</Alert>
                    </div>
                    <div className="row">
                        <p style={{fontSize: "30px"}}>Pointer : </p>
                        <h2 style={{paddingLeft: "10px"}}><Badge variant={"dark"}>{pointerDOM}</Badge></h2>
                    </div>

                </div>
                <div className="col">
                    <p style={{fontSize: "30px", textAlign: "center"}}><Badge variant={"info"} pill>Stack : </Badge></p>
                    {stackDOM.map((val, index) => (
                        <StackSketch value={val} id={val} key={index}/>
                    ))}
                </div>
            </div>
            <div className="d-flex flex-wrap justify-content-center">
                <ButtonGroup>
                    <FormControl id={'textField2'} type={"text"} placeholder={"Enter a value to Start DFS! "}
                                 onChange={(e) => (textFieldValue = e.target.value)}/>
                    <button onClick={checkTheInput} className="btn btn-outline-success" disabled={isStarted}>Start</button>
                    <button onClick={flush} className="btn btn-outline-danger">Reset</button>
                </ButtonGroup>
            </div>
         </React.Fragment>
    )

};

export default DFS;