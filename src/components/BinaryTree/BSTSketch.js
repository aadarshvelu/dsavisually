import React from 'react';

import {Badge} from 'react-bootstrap';

import {FiArrowUpRight} from 'react-icons/fi';

import {FiArrowUpLeft} from 'react-icons/fi';

const sketch = (props) => {

    return (
        <React.Fragment>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex flex-wrap justify-content-center">
                            { props.list[0] &&
                            <h3>
                                <Badge pill variant="danger">{props.list[0]}</Badge>
                            </h3>
                            }
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[1] && <FiArrowUpRight size={'20px'}/>}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            {props.list[2] && <FiArrowUpLeft size={'20px'}/>}
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[1] && <h3><Badge pill variant="warning">{props.list[1]}</Badge></h3>}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            {props.list[2] && <h3><Badge pill variant="info">{props.list[2]}</Badge></h3>}
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col col-lg-5">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[3] && <FiArrowUpRight size={'20px'}/>}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[4] && <FiArrowUpLeft size={'20px'} />}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            {props.list[5] && <FiArrowUpRight size={'20px'}/>}
                        </div>
                    </div>
                    <div className="col col-lg-5">
                        {props.list[6] && <FiArrowUpLeft size={'20px'}/>}
                    </div>
                </div>
                <div className="row">
                    <div className="col col-xl-5">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[6] && <h3><Badge pill variant="warning">{props.list[3]}</Badge></h3>}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            {props.list[4] && <h3><Badge pill variant="info">{props.list[4]}</Badge></h3>}
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            {props.list[5] && <h3><Badge pill variant="warning">{props.list[5]}</Badge></h3>}
                        </div>
                    </div>
                    <div className="col col-xl-5">
                        {props.list[6] && <h3><Badge pill variant="info">{props.list[6]}</Badge></h3>}
                    </div>
                </div>
            </div>
        </React.Fragment>
    )

};

export default sketch;