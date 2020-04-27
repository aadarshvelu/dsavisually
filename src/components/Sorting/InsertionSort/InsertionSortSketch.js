import React from 'react';
import { FormControl, ButtonGroup, Badge } from 'react-bootstrap';

const Sketch = () => {

    let value = "", list = [];

    const [listDOM, updateList] = React.useState([]);

    const [isFinished, updateFinished] = React.useState(false);

    const [pointer, updatePointer] = React.useState(0);

    const [isPullBackNeeded, updatePullBackNeeded] = React.useState(false);

    const push = () => {
        updateList([...listDOM, parseInt(value)]);
        document.getElementById("textField").value = "";
    };

    const startSorting = () => {
        let swap;
        list = [...listDOM];
        if (isPullBackNeeded) {
            swap = list[pointer - 1];
            list[pointer - 1] = list[pointer];
            list[pointer] = swap;
            if (list[pointer-1] < list[pointer]) {
                updatePullBackNeeded(false);
            }
        } else {
            for (let i = 0;i < list.length;i++) {
                if (list[i] > list[i+1]) {
                    swap = list[i];
                    list[i] = list[i + 1];
                    list[i + 1] = swap;
                    if (list[i-1] > list[i]) {
                        updatePointer(i);
                        updatePullBackNeeded(true);
                        break;
                    }
                    break;
                }
            }
        }
        checkSorted(list);
        updateList([...list]);
    };

    const checkSorted = (list) => {
        let isSwapped = true;
            for (let i = 0;i < list.length;i++) {
                if (list[i] > list[i + 1]) {
                    isSwapped = false;
                    break;
                }
            }
        if (isSwapped) {
            updateFinished(true);
        }
    }

    const flush = () => {
      document.getElementById("textField").value = "";
      updateList([]);
      updateFinished(false);
      updatePullBackNeeded(false);
      updatePointer(0);
      console.clear();
    };

    return(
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
    )

};

export default Sketch;