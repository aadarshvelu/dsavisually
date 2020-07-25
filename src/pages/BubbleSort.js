import React from 'react';
import Explanation from "../components/Explanation";
import BSortSketch from "../components/Sorting/BubbleSort/BubbleSortSketch";

const BubbleSort = () => {

    return (
        <React.Fragment>
            <div className="container">
                <Explanation name={"BubbleSort"} type={"BubbleSort"} isSketchAvailable={false}/>
                <BSortSketch/>
            </div>
        </React.Fragment>
    )

};

export default BubbleSort;