import React from 'react';

import Explanation from "../components/Explanation";

import BSTSketch from "../components/BinaryTree/BSTSketch";

import {Button, ButtonGroup, FormControl, Alert, Badge} from "react-bootstrap";

const Heaps = () => {

    let fValue;

    const [tree1, updateTree1] = React.useState(new Array(7));

    const [tree2, updateTree2] = React.useState(new Array(7));

    const [maxHeapList, updateMaxHeapList] = React.useState([]);

    const [minHeapList, updateMinHeapList] = React.useState([]);

    const minHeaps = async () => {
        minHeapList.push(parseInt(fValue));
        let child = minHeapList[minHeapList.length-1], currentIndex = minHeapList.length-1, swap;
        if (minHeapList.length === 1) {
          // Do Nothing!
        } else {
          while (true) {
            if (minHeapList[Math.floor((currentIndex + 1) / 2) - 1] < child) {
              swap = minHeapList[Math.floor((currentIndex + 1) / 2) - 1];
              minHeapList[Math.floor((currentIndex + 1) / 2) - 1] = child;
              minHeapList[currentIndex] = swap;
              currentIndex = Math.floor((currentIndex + 1) / 2) - 1;
              child = minHeapList[currentIndex];   
            } else {
              break;
            }
          }
        }
        updateMinHeapList([...minHeapList]);
        if (minHeapList.length !== 8) {
            await updateTree1([...minHeapList.concat(new Array(parseInt(7 - minHeapList.length)))]);
            flush();
        } 
    };

    const maxHeaps = async () => {
        maxHeapList.push(parseInt(fValue));
        let child = maxHeapList[maxHeapList.length-1], currentIndex = maxHeapList.length-1, swap;
        if (maxHeapList.length === 1) {
          // Do Nothing!
        } else {
          while (true) {
            if (maxHeapList[Math.floor((currentIndex + 1) / 2) - 1] > child) {
              swap = maxHeapList[Math.floor((currentIndex + 1) / 2) - 1];
              maxHeapList[Math.floor((currentIndex + 1) / 2) - 1] = child;
              maxHeapList[currentIndex] = swap;
              currentIndex = Math.floor((currentIndex + 1) / 2) - 1;
              child = maxHeapList[currentIndex];   
            } else {
              break;
            }
          }
        }
        updateMaxHeapList([...maxHeapList]);
        if (maxHeapList.length !== 8) {
            await updateTree2([...maxHeapList.concat(new Array(parseInt(7 - maxHeapList.length)))]);
            flush();
        } 
    };

    const resetTree1 = () => {
        updateMinHeapList([]);
        updateTree1([]);
        flush();
    };

    const resetTree2 = () => {
        updateMaxHeapList([]);
        updateTree2([]);
        flush();
    };

    const flush = () => {
        document.getElementById('textField').value = "";
        document.getElementById('textField1').value = "";
    };

    return (
        <React.Fragment>
            <div className="container">
                <Explanation name="Heaps" type={"heaps"} isSketchAvailable={true}/>
                
                <Alert variant="success">
                    <Alert.Heading>Hey,</Alert.Heading>
                    <p>
                        You can only add up to 7 values only. 
                        First Sketch the values in your mind or in a paper. Then try it out,
                    </p>
                    <hr/>
                </Alert>
                <p style={{fontSize: "30px", textAlign: "center"}}><Badge variant={"danger"} pill>Min Heap</Badge></p>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <FormControl autoComplete={"false"} id={'textField'} type={"text"}
                                     placeholder={"Enter a value to Add!"} onChange={(e) => (fValue = e.target.value)}/>
                        <Button className="btn" variant="outline-primary" onClick={minHeaps}>Add</Button>
                        <Button className="btn" variant="outline-danger" onClick={resetTree1}>RESET</Button>
                    </ButtonGroup>
                </div>
                <BSTSketch list={tree1}/>
                <hr/>
                <p style={{fontSize: "30px", textAlign: "center"}}><Badge variant={"danger"} pill>Max Heap</Badge></p>
                <div className="d-flex m-3 flex-wrap justify-content-around">
                    <ButtonGroup>
                        <FormControl autoComplete={"false"} id={'textField1'} type={"text"}
                                     placeholder={"Enter a value to Add!"} onChange={(e) => (fValue = e.target.value)}/>
                        <Button className="btn" variant="outline-primary" onClick={maxHeaps}>Add</Button>
                        <Button className="btn" variant="outline-danger" onClick={resetTree2}>RESET</Button>
                    </ButtonGroup>
                </div>
                <BSTSketch list={tree2}/>
                <hr/>
            </div>
        </React.Fragment>
    )

};

export default Heaps;