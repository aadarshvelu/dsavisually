import React from 'react';

import { Alert } from "react-bootstrap";

import GD1 from "../../assets/GraphPracImg/GD1.png";

import BFS from "./BFS";

import DFS from "./DFS";

const sketch = () => {

    return (
        <React.Fragment>
            <div className="sketch">
                <div className="d-flex flex-wrap justify-content-center">
                    <Alert variant='primary'>Let's Have Some Fun!</Alert>
                </div>
            </div>
            <div className="visualization">
                <div className="Imgs">
                    <div className="d-flex flex-wrap justify-content-center">
                        <img src={GD1} alt={""} className="img-thumbnail"/>
                    </div>
                </div>
                <BFS/>
                <br/>
                <div className="Imgs">
                    <div className="d-flex flex-wrap justify-content-center">
                        <img src={GD1} alt={""} className="img-thumbnail"/>
                    </div>
                </div>
                <br/>
                <DFS/>
            </div>
        </React.Fragment>
    )

};

export default sketch;