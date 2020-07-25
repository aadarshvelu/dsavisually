import React from 'react';

import Explanation from "../components/Explanation";
import StackSketch from "../components/Stack/StackSketch";

import {Button, ButtonGroup, FormControl} from "react-bootstrap";

const Stack = () => {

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
        for (let i in list) {
            if (i !== '0') {
                newList.push(list[i]);
            }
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
                <Explanation name={"Stack"} type={"stack"} isSketchAvailable={true}/>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <FormControl id={'textField'} type={"text"} placeholder={"Enter a value to push!"}
                                     onChange={(e) => (value = e.target.value)}/>
                        <Button className="btn" variant="outline-primary" onClick={pushValue}>PUSH</Button>
                        <Button className="btn" variant="outline-danger" onClick={popValue}>POP</Button>
                        <Button className="btn" variant="outline-info" onClick={reset}>RESET</Button>
                    </ButtonGroup>
                </div>
                {list.map((elem, key) => (
                    <StackSketch value={elem} key={key}/>
                ))}
            </div>
        </React.Fragment>
    );
};

export default Stack;