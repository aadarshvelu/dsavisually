import React from "react";
import {Badge, ButtonGroup} from "react-bootstrap";

import {MdCompareArrows} from 'react-icons/md';

const DLLExpSketch = () => {

    return (
        <React.Fragment>
            <ButtonGroup className="d-flex flex-wrap">
                <h1><Badge variant={'primary'} border="dark">previous</Badge></h1>
                <h1><Badge variant={'secondary'} border="dark">value</Badge></h1>
                <h1><Badge variant={'info'} border="dark">next</Badge></h1>
                <MdCompareArrows size={"50px"} color="black"/>
                <h1><Badge variant={'primary'} border="dark">previous</Badge></h1>
                <h1><Badge variant={'secondary'} border="dark">value</Badge></h1>
                <h1><Badge variant={'info'} border="dark">next</Badge></h1>
                <MdCompareArrows size={"50px"} color="black"/>
            </ButtonGroup>
        </React.Fragment>
    )

};

export default DLLExpSketch;