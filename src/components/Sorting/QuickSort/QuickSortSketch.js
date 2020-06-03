import React from 'react';

import { FormControl, ButtonGroup, Badge } from 'react-bootstrap';

const Sketch = () => {

    let value = "", list = [];

    const [listDOM, updateList] = React.useState([]);

    const [isFinished, updateFinished] = React.useState(false);

    const [pivot, updatePivot] = React.useState(0);

    const [smallestElemArr, updateSmallestElemArr] = React.useState([]);

    const [largestElemArr, updatelargestElemArr] = React.useState([]);

    const push = () => {
        updateList([...listDOM, parseInt(value)]);
        document.getElementById("textField").value = "";
    };

    const startSorting = (arr) => {
        console.clear();
        if (arr.length === 0) return;
        arr = [7, 5, 3, 1, 4];
        sort(arr);
        console.log(sort(smallestElemArr), sort(largestElemArr));
    };

    const sort = async (arr) => {
        let pivo = arr[arr.length-1], smArr = [], xlArr = [];
        for (let i = 0;i < arr.length-1;i++) {
            if (arr[i] > pivo) {
                xlArr.push(arr[i])
            } else {
                smArr.push(arr[i]);
            }
        }        
        console.log([...smArr, pivo, ...xlArr]);
        await updateSmallestElemArr([...smArr]);
        await updatelargestElemArr([...xlArr]);
        return true;
    }

    const flush = () => {
      document.getElementById("textField").value = "";
      updateList([]);
      updateFinished(false);
      updatePivot(0);
      updateSmallestElemArr([]);
      updatelargestElemArr([]);
      console.clear();
    };

    return ( 
        <React.Fragment>
            <div className="d-flex flex-wrap justify-content-center">
                <ButtonGroup>
                    <FormControl id={"textField"} placeholder="Enter values to add!" onChange={(e) => (value = e.target.value)}/>
                    <button onClick={push} className="btn btn-outline-warning">ADD</button>
                    <button onClick={flush} className="btn btn-outline-danger">RESET</button>
                </ButtonGroup>
            </div>
            <div className="d-flex flex-wrap justify-content-center py-3">
                <div className="row"  >
                    {listDOM.map((elem, index) => (
                        <h1 key={index} style={{paddingLeft: "10px"}}><Badge  variant={"primary"} border={"dark"}>{elem}</Badge></h1>
                    ))}
                </div>
            </div>
            <div className="row d-flex flex-wrap justify-content-center">
                <button onClick={startSorting} disabled={isFinished} className="btn btn-outline-success">{(isFinished) ? "Sorted!" : "Sort"}</button>
            </div>
        </React.Fragment>
     );
}
 
export default Sketch;