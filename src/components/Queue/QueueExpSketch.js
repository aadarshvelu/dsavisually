import React from "react";
import {Badge, ButtonGroup} from "react-bootstrap";
import {FaLongArrowAltLeft} from 'react-icons/fa';

const explanationSketch = () => {

    return (
        <React.Fragment>
            <ButtonGroup className="d-flex flex-wrap justify-content-center">
            <p style={{fontSize : "30px"}}>DeQueue</p>
            <FaLongArrowAltLeft size={"50px"} color="black"/>
                <h1><Badge variant={'primary'} border="dark">elem 1</Badge></h1>
            <FaLongArrowAltLeft size={"50px"} color="black"/>
                <h1><Badge variant={'warning'} border="dark">elem 2</Badge></h1>
            <FaLongArrowAltLeft size={"50px"} color="black"/>
            <p style={{fontSize : "30px"}}>EnQueue</p>
            </ButtonGroup>
        </React.Fragment>
    )

};

export default explanationSketch;