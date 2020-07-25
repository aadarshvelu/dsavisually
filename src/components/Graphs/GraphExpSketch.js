import React from "react";
import {Badge} from "react-bootstrap";

import {FaArrowsAltH} from 'react-icons/fa'
import {GiPerson} from 'react-icons/gi';

const explanationSketch = () => {

    return (
        <React.Fragment>
            <div className="row">
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center">
                        <h3><Badge pill variant="info"><GiPerson size={"30px"}/></Badge></h3>
                    </div>
                </div>
                <div className="col-2">
                    <div className="d-flex flex-wrap justify-content-center">
                        <FaArrowsAltH size={'40px'}/>
                    </div>
                </div>
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center">
                        <h3><Badge pill variant="info"><GiPerson size={"30px"}/></Badge></h3>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center">
                        <FaArrowsAltH size={'40px'} style={{transform: 'rotate(70deg)'}}/>
                    </div>
                </div>
                <div className="col-2">

                </div>
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center" style={{transform: 'rotate(90deg}'}}>
                        <FaArrowsAltH size={'40px'} style={{transform: 'rotate(-70deg)'}}/>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center">
                        <h3><Badge pill variant="info"><GiPerson size={"30px"}/></Badge></h3>
                    </div>
                </div>
                <div className="col-2">
                    <div className="d-flex flex-wrap justify-content-center">
                        <FaArrowsAltH size={'40px'}/>
                    </div>
                </div>
                <div className="col-5">
                    <div className="d-flex flex-wrap justify-content-center">
                        <h3><Badge pill variant="info"><GiPerson size={"30px"}/></Badge></h3>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )

};

export default explanationSketch;