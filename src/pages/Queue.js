import React from 'react';
import Explanation from "../components/Explanation";
import {Button, ButtonGroup, FormControl} from "react-bootstrap";
import QueueSketch from "../components/Queue/QueueSketch";

const Queue = () => {

    let value = undefined;

    const [list, updateList] = React.useState([]);

    const pushValue = () => {
        if (value !== undefined && value !== '') {
            let newList = [];
            newList.push(value);
            for (let i in list) {
                newList.push(list[i]);
            }
            updateList(newList);
            flush();
        }
    };

    const popValue = () => {
        let newList = [];
        for (let i = 0; i < list.length - 1; i++) {
            newList[i] = list[i];
        }
        updateList(newList);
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
                <Explanation name={"Queue"} type={"queue"} isSketchAvailable={true}/>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <FormControl id={'textField'} type={"text"} placeholder={"Enter a value to Enqueue!"}
                                     onChange={(e) => (value = e.target.value)}/>
                        <Button className="btn" variant="outline-primary" onClick={pushValue}>ENQUEUE</Button>
                        <Button className="btn" variant="outline-danger" onClick={popValue}>DEQUEUE</Button>
                        <Button className="btn" variant="outline-info" onClick={reset}>RESET</Button>
                    </ButtonGroup>
                </div>
                <div className="row">
                    {list.map((elem, key) => (
                        <QueueSketch value={elem} key={key}/>
                    ))}
                </div>
            </div>
        </React.Fragment>
    )

};

export default Queue;