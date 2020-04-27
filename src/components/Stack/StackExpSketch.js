import React from "react";
import {Badge} from "react-bootstrap";

const explanationSketch = () => {

    return (
        <React.Fragment>
            <div className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={'primary'} border="dark">elem 4</Badge></h1>
            </div>
            <div className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={'warning'} border="dark">elem 3</Badge></h1>
            </div>

            <div className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={'info'} border="dark">elem 2</Badge></h1>
            </div>
            <div className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={'dark'} border="dark">elem 1</Badge></h1>
            </div>
        </React.Fragment>
    )

};

export default explanationSketch;