import React from 'react';
import { Badge, Form, Table, Alert } from "react-bootstrap";
import QueueSketch from '../Queue/QueueSketch';
import 'react-bootstrap-range-slider/dist/react-bootstrap-range-slider.css';

/* Animations  */
import { motion, AnimatePresence } from 'framer-motion';
import animateBtnVariant from '../Animations/ButtonGrpVariants';

const BFS = (props) => {

    const {
        isAutomaticExecutation,
        executationSpeed,
        updatePanelBoardState,
    } = props

    let textFieldValue;

    const [pointerDOM, updatePointer] = React.useState(0);

    const [queueDOM, updateQueue] = React.useState([]);

    const [visitedArrayDOM, updateVisitedArray] = React.useState([0, 0, 0, 0, 0, 0]);

    const [consoleDOM, updateConsole] = React.useState([]);

    const [isStarted, updateStarted] = React.useState(false);

    const [whiteBoard, updateWhiteBoard] = React.useState(['Start Traversal !'])

    const [isCompleted, updateDone] = React.useState(false)

    const [isToDisableReset, updateResetState] = React.useState(false)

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

    React.useEffect(() => {
        flush()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAutomaticExecutation])

    React.useEffect(() => {
        setTimeout(() => {
            if (queueDOM.length !== 0 && !isAutomaticExecutation) {
                writeInWhiteBoard(queueDOM[0])
                BFS();
            }
        }, getTime());
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visitedArrayDOM]);

    const inputRef = React.useRef(null)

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

    const onSubmit = (evt) => {
        if (evt.keyCode === 13) {
            checkTheInput()
        }
    }

    const checkTheInput = () => {
        let list = [...arr];
        for (let i = 0; i < list.length; i++) {
            if (list[i] === parseInt(textFieldValue)) {
                updateWhiteBoard([`You Have Started Traversal With Value ${textFieldValue}, The Value ${textFieldValue} Is Pushed To Queue And Marked As Visited In Visited Array, So The Value ${textFieldValue} Has ${adjacencyMap.get(parseInt(textFieldValue)).length} Adjacents, ${adjacencyMap.get(parseInt(textFieldValue))} Are Pushed To Queue And Marked As Visited In Visited Array And Dequeue The Value ${textFieldValue} And Print The Value In Console.`])
                BFS();
                break;
            }
        }
    }

    const writeInWhiteBoard = (value) => {
       
        const hasVisitedAdjacents = (list) => {
            for (let i in list) {
                if (visitedArrayDOM[arr.indexOf(parseInt(list[i]))] === 1) {
                    return true
                }
            }
            return false
        }

        const getUnvisitedAdjacents = (list) => {
            const unvisited = []
            const visited = []
            for (let i in list) {
                if (visitedArrayDOM[arr.indexOf(parseInt(list[i]))] === 0) {
                    unvisited.push(list[i])
                } else {
                    visited.push(list[i])
                }
            }
            return `Here ${visited.length > 1 ? `values`: `value`} ${visited} Are Already Visited ${unvisited.length > 0 ? `So, Pushing The Unvisited ${unvisited} ${unvisited.length > 1 ? `values`: `value`} To Queue And Marked As Visited In Visited Array` : ``}`
        }

        updateWhiteBoard([...whiteBoard,`The Value ${value} Has ${adjacencyMap.get(parseInt(value)).length} Adjacents, ${(hasVisitedAdjacents(adjacencyMap.get(parseInt(value))) ? getUnvisitedAdjacents(adjacencyMap.get(parseInt(value))) : `${adjacencyMap.get(parseInt(value))} Are Pushed To Queue`)} And Dequeue The Value ${value} And Print The Value In Console.`])
    }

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
        updateResetState(true && !isAutomaticExecutation)
        updatePanelBoardState(true && !isAutomaticExecutation)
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
        if ([...consoleDOM, pointer].length === 6) {
            updateDone(true)
            updateResetState(false)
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

    const validateProceed = () => {
        if (isStarted && !isCompleted) {
            writeInWhiteBoard(queueDOM[0])
            BFS()
        }
    }

    const flush = () => {
        inputRef.current.value = "";
        updateVisitedArray([0, 0, 0, 0, 0, 0]);
        updatePointer(0);
        updateQueue([]);
        updateConsole([]);
        updateStarted(false);
        updateDone(false);
        updateResetState(false);
        updatePanelBoardState(false);
        updateWhiteBoard(['Start Traversal !']);
        console.clear();
    };

    return (
        <React.Fragment>
            <h2 style={{ fontSize: '40px' }}><span className="badge badge-success">BFS : </span></h2>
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
                    <div className="alert alert-primary">
                        <p className="text-center">White Board</p>
                        {whiteBoard.map((values, index) => (
                            <React.Fragment>
                                <br/>
                                {`${index+1}) ${values}`}
                                <br/>
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="row">
                        <p style={{fontSize: "30px", textAlign: "center", marginRight: '20px' }}><Badge variant={"info"} pill>Queue : </Badge></p>
                        <AnimatePresence exitBeforeEnter initial={false}>
                            {queueDOM.map((val, index) => (
                                <motion.div key={index} exit={{ x: '-100vw' }}>
                                    <QueueSketch value={val.toString()} key={index} index={index}/>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <div disabled={true} className="d-flex justify-content-center m-4">
                        {(isAutomaticExecutation && isStarted) && 
                            <motion.div className="btn btn-dark btn-lg" onClick={validateProceed} variants={animateBtnVariant} whileHover="hover" whileTap="tap" animate="animate">
                                { !isCompleted ? 'Proceed' : 'Done!' }
                            </motion.div>
                        }
                    </div>
                    <div className="row d-flex flex-wrap justify-content-center">
                        <Alert variant={"success"}>BFS
                            : {(consoleDOM.length !== 0) ? consoleDOM.map(item => ("  " + item)) : null}</Alert>
                    </div>
                    <div className="row">
                        <p style={{fontSize: "30px"}}>Pointer : </p>
                        <h5 style={{ paddingLeft: "10px", marginTop: '8px' }}><Badge variant={"dark"}>{pointerDOM}</Badge></h5>
                    </div>
                    <div className="d-flex flex-wrap justify-content-center">
                        <div className="form-inline">
                            <Form.Control type={"text"} ref={inputRef} placeholder={"Enter a value to Start BFS!"}
                                          onKeyDown={onSubmit} onChange={(e) => (textFieldValue = e.target.value)}/>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-success" onClick={checkTheInput} disabled={isStarted}>Start
                            </motion.button>
                            <motion.button type="button" variants={animateBtnVariant} animate="animate" whileTap="tap"
                                           whileHover="hover" className="btn btn-danger" onClick={flush} disabled={isToDisableReset}>Reset
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )

};

export default BFS;