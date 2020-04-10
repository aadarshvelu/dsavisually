import React from 'react';

import {Badge} from 'react-bootstrap';

import {FiArrowUpRight} from 'react-icons/fi';

import {FiArrowUpLeft} from 'react-icons/fi';

const BSTSketch = (props) => {

    console.log(props.list);

    return (
        <React.Fragment>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex flex-wrap justify-content-center">
                            <h3 style={{display: (props.list[0] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="danger">{props.list[0]}</Badge>
                            </h3>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            <FiArrowUpRight style={{display: (props.list[1] !== undefined) ? 'block' : 'none'}}
                                            size={'20px'}/>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            <FiArrowUpLeft style={{display: (props.list[2] !== undefined) ? 'block' : 'none'}}
                                           size={'20px'}/>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            <h3 style={{display: (props.list[1] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="warning">{props.list[1]}</Badge>
                            </h3>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            <h3 style={{display: (props.list[2] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="info">{props.list[2]}</Badge>
                            </h3>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col col-lg-5">
                        <div className="d-flex flex-wrap justify-content-end">
                            <FiArrowUpRight style={{display: (props.list[3] !== undefined) ? 'block' : 'none'}}
                                            size={'20px'}/>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            <FiArrowUpLeft style={{
                                display: (props.list[4] !== undefined) ? 'block' : 'none',
                                paddingRight: '10px'
                            }} size={'20px'}/>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            <FiArrowUpRight
                                style={{display: (props.list[5] !== undefined) ? 'block' : 'none', paddingLeft: '10px'}}
                                size={'20px'}/>
                        </div>
                    </div>
                    <div className="col col-lg-5">
                        <FiArrowUpLeft style={{display: (props.list[6] !== undefined) ? 'block' : 'none'}}
                                       size={'20px'}/>
                    </div>
                </div>
                <div className="row">
                    <div className="col col-xl-5">
                        <div className="d-flex flex-wrap justify-content-end">
                            <h3 style={{display: (props.list[3] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="warning">{props.list[3]}</Badge>
                            </h3>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-end">
                            <h3 style={{display: (props.list[4] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="info">{props.list[4]}</Badge>
                            </h3>
                        </div>
                    </div>
                    <div className="col">
                        <div className="d-flex flex-wrap justify-content-start">
                            <h3 style={{display: (props.list[5] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                           variant="warning">{props.list[5]}</Badge>
                            </h3>
                        </div>
                    </div>
                    <div className="col col-xl-5">
                        <h3 style={{display: (props.list[6] !== undefined) ? 'block' : 'none'}}><Badge pill
                                                                                                       variant="info">{props.list[6]}</Badge>
                        </h3>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )

};

export default BSTSketch;