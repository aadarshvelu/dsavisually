import React from 'react';
import Explanation from "../components/Explanation";
import {Button, ButtonGroup, Form} from "react-bootstrap";
import QueueSketch from "../components/Queue/QueueSketch";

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
                <Explanation name={"Queue"} type={"queue"} isSketchAvailable={true}/>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <Form.Control id={'textField'} type={"text"} ref={inputRef} placeholder={"Enter a value to Enqueue!"} onKeyDown={onSubmit}/>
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