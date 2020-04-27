import  React  from 'react';
import { FormControl, ButtonGroup, Badge } from 'react-bootstrap';

const Sketch = () => {

    let value = "", list = [];

    const [listDOM, updateList] = React.useState([]);

    const [isFinished, updateFinished] = React.useState(false);

    const [pointer, updatePointer] = React.useState(0);

    const push = () => {
        updateList([...listDOM, parseInt(value)]);
        document.getElementById("textField").value = "";
    };

    const startSorting = () => {
        list = [...listDOM];
        let swap;
        for (let i = pointer;i < list.length-1;i++) {
            if (list[i] > list[i + 1]) {
                swap = list[i];
                list[i] = list[i + 1];
                list[i + 1] = swap;
                updatePointer(i);
                break;
            }
            updatePointer(i);
            if (i === list.length-2) {
                updatePointer(0);
            }
        }
        checkSorted(list);
        updateList(list);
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
            <div className="col">
                <div className="row"> 
                    <p style={{fontSize: "30px"}}>Pointer : </p>
                    <h2 style={{paddingLeft: "10px"}}><Badge variant={"dark"}>{pointer}</Badge></h2>
                </div>
                <div className="row">
                    <p style={{paddingTop : "0px", paddingLeft : "10px"}}>( Denotes the index )</p>
                </div>
            </div>
            <div className="row d-flex flex-wrap justify-content-center">
                <button onClick={startSorting} disabled={isFinished} className="btn btn-outline-success">{(isFinished) ? "Sorted!" : "Sort"}</button>
            </div>
        </React.Fragment>
    )

};

export default Sketch;