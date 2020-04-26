import React from 'react';
import Explanation from "../components/Explanation";
import BSortSketch from "../components/Sorting/BSort/BSortSketch";

const sort = () => {

    return (
        <React.Fragment>
            <div className="container">
                <Explanation name={"Bubble Sort"} type={"BSort"} isSketchAvailable={false}/>
                <BSortSketch/>
            </div>
        </React.Fragment>
    )

};

export default sort;