import React from 'react';
import {Badge, ButtonGroup, FormControl, Table, Alert} from "react-bootstrap";
import QueueSketch from '../Queue/QueueSketch';

const BFS = () => {

    let textFieldValue;

    const [pointerDOM, updatePointer] = React.useState(0);

    const [queueDOM, updateQueue] = React.useState([]);

    const [visitedArrayDOM, updateVisitedArray] = React.useState([0, 0, 0, 0, 0, 0]);

    const [consoleDOM, updateConsole] = React.useState([]);

    const [isStarted, updateStarted] = React.useState(false);

    let pointer = 0, visitedArray = [0, 0, 0, 0, 0, 0], queue = [];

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
                BFS();
                break;
            }
        }
    }

    React.useEffect(() => {
        setTimeout(() => {
            if (queueDOM.length !== 0) {
                BFS();
            }
        }, 4000);
    }, [visitedArrayDOM]);

    const enQueue = (value) => {
        let newQueue = [...queue];
        newQueue.push(value);
        queue = newQueue;
    };

    const deQueue = () => {
        let newQueue = [], peek = queue[0];
        for (let i = 0, j = 1; i < queue.length, j < queue.length; i++, j++) {
            newQueue[i] = queue[j];
        }
        queue = newQueue;
        return peek;
    };

    const BFS = () => {
        updateStarted(true);
        queue = [...queueDOM];
        visitedArray = [...visitedArrayDOM];
        pointer = pointerDOM;
        if (queue.length === 0) {
            enQueue(parseInt(textFieldValue));
            hadVisited(parseInt(textFieldValue));
        }
        pointer = deQueue();
        let adjacency = getAdjacentOfValues(pointer);
        for (let i = 0; i < adjacency.length; i++) {
            enQueue(adjacency[i]);
            visitedArray[arr.indexOf(adjacency[i])] = 1;
        }
        if (pointer !== pointerDOM) {
            updateConsole([...consoleDOM, pointer]);
        }
        hadVisited(pointer);
        rePaintDOM();
    };

    const rePaintDOM = () => {
        updatePointer(pointer);
        updateQueue(queue);
        updateVisitedArray(visitedArray);
    };

    const hadVisited = (val) => {
        let newVisArr = [...visitedArray];
        newVisArr[arr.indexOf(val)] = 1;
        visitedArray = newVisArr;
    };

    const getAdjacentOfValues = (key) => {
        let adjacencyList = [];
        let values = adjacencyMap.get(key);
        for (let i = 0; i < values.length; i++) {
            if (visitedArray[arr.indexOf(values[i])] === 0) {
                adjacencyList.push(values[i]);
            }
        }
        return adjacencyList;
    };

    const flush = () => {
        document.getElementById('textField').value = "";
        updateVisitedArray([0, 0, 0, 0, 0, 0]);
        updatePointer(0);
        updateQueue([]);
        updateConsole([]);
        updateStarted(false);
        console.clear();
    };

    return (
        <React.Fragment>
            <p style={{fontSize: "30px"}}>BFS : </p>
            <div className="row">
                <div className="col">
                    <div className="visitedArray">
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
                    <div className="row">
                        <p style={{fontSize: "30px", textAlign: "center"}}><Badge variant={"info"} pill>Queue : </Badge>
                        </p>
                        {queueDOM.map((val, index) => (
                            <QueueSketch value={val} key={index}/>
                        ))}
                    </div>
                    <div className="row d-flex flex-wrap justify-content-center">
                        <Alert variant={"success"}>BFS
                            : {(consoleDOM.length !== 0) ? consoleDOM.map(item => ("  " + item)) : null}</Alert>
                    </div>
                    <div className="row">
                        <p style={{fontSize: "30px"}}>Pointer : </p>
                        <h2 style={{paddingLeft: "10px"}}><Badge variant={"dark"}>{pointerDOM}</Badge></h2>
                    </div>
                    <div className="d-flex flex-wrap justify-content-center">
                        <ButtonGroup>
                            <FormControl id={'textField'} type={"text"} placeholder={"Enter a value to Start BFS!"}
                                         onChange={(e) => (textFieldValue = e.target.value)}/>
                            <button onClick={checkTheInput} className="btn btn-outline-success" disabled={isStarted}>Start</button>
                            <button onClick={flush} className="btn btn-outline-danger">Reset</button>
                        </ButtonGroup>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )

};

export default BFS;