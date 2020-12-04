import React from 'react';

import Explanation from "../components/Explanation";
import GraphSketch from "../components/Graphs/GraphsSketch";

const GraphTheory = () => {

    return (
        <div className="container">
            <Explanation type="GT" name={"Graphs"} isSketchAvailable={false}/>
            <GraphSketch/>
        </div>
    );

};

export default GraphTheory;