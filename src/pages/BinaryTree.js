import React from 'react';

import Explanation from "../components/Explanation";

import BSTSketch from "../components/BinaryTree/BSTSketch";

import {Button, ButtonGroup, FormControl, Alert} from "react-bootstrap";

const BinaryTree = () => {

    let textFieldValue;

    const [list, updateList] = React.useState(new Array(7));

    const pushValue = () => {

        let newList = [...list];

        let value = parseInt(textFieldValue);

        if (newList[0] === undefined) {
            newList[0] = value;
        } else {

            if ((newList[0] > value) && (newList[1] === undefined)) {
                newList[1] = value;
            } else if ((newList[0] < value) && (newList[2] === undefined)) {
                newList[2] = value;
            } else {

                if (newList[0] > value) {
                    if ((newList[1] > value) && (newList[3] === undefined)) {
                        newList[3] = value;
                    } else if ((newList[1] < value) && (newList[4] === undefined)) {
                        newList[4] = value;
                    }
                }
                if (newList[0] < value) {
                    if ((newList[2] > value) && (newList[5] === undefined)) {
                        newList[5] = value;
                    } else if ((newList[2] < value) && (newList[6] === undefined)) {
                        newList[6] = value;
                    }
                }
            }
        }
        updateList(newList);
        flush();
    };

    const reset = () => {
        updateList([]);
        flush();
    };

    const flush = () => {
        document.getElementById('textField').value = "";
    };

    return (
        <React.Fragment>
            <div className="container">
                <Explanation name={"Binary Tree"} type={"BST"} isSketchAvailable={true}/>
                <Alert variant="success">
                    <Alert.Heading>Hey,</Alert.Heading>
                    <p>
                        You can only add up to 7 values only.Duplications and negative values are not allowed. So I
                        preferred some values Or please start the root from Greater than 15 or above for convenience.
                        First Sketch the given values in your mind or in a paper. Then try it out,
                    </p>
                    <hr/>
                    <p className="mb-0 row">
                        <div className="col">[22, 10, 30, 5, 12, 24, 35]</div>
                        <div className="col">[55, 60, 30, 88, 13, 40, 57]</div>
                        <div className="col">[15, 22, 64, 10, 8, 12, 20]</div>
                        <div className="col">[33, 66, 11, 15, 3, 99, 44]</div>
                    </p>
                </Alert>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <FormControl autoComplete={"false"} id={'textField'} type={"text"}
                                     placeholder={"Enter a value to Add!"} onChange={(e) => (textFieldValue = e.target.value)}/>
                        <Button className="btn" variant="outline-primary" onClick={pushValue}>Add</Button>
                        <Button className="btn" variant="outline-danger" onClick={reset}>RESET</Button>
                    </ButtonGroup>
                </div>
                <BSTSketch list={list}/>
                <hr/>
            </div>
        </React.Fragment>
    )

};

export default BinaryTree;