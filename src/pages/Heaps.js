import React from 'react';

import Explanation from "../components/Explanation";

import HeapSketch from "../components/Heaps/HeapSketch";

const Heaps = () => {
   
    return (
        <React.Fragment>
            <div className="container">
                <Explanation name="Heaps" type={"heaps"} isSketchAvailable={true}/>
                <HeapSketch/>
            </div>
        </React.Fragment>
    )

};

export default Heaps;