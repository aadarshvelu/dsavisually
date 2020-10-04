import React from "react";

import {Badge} from "react-bootstrap";

const explanationSketch = () => {

    return (
        <React.Fragment>
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex flex-wrap justify-content-center">
                            <h3><Badge pill variant="primary">ROOT</Badge></h3>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            <h3><Badge pill variant="warning">LEFT CHILD</Badge></h3>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            <h3><Badge pill variant="info">RIGHT CHILD</Badge></h3>
                        </div>
                    </div>
                </div>
        </React.Fragment>
    )

};

export default explanationSketch;