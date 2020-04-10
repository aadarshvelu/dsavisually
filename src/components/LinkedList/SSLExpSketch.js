import {Badge, ButtonGroup} from "react-bootstrap";
import React from "react";

import {FaLongArrowAltRight} from 'react-icons/fa';

const SSLExpSketch = () => {

    return (
        <React.Fragment>
            <ButtonGroup className="d-flex flex-wrap">
                <h1><Badge variant={'secondary'} border={"dark"}>value</Badge></h1>
                <h1><Badge variant={'info'} border="dark">next</Badge></h1>
                <FaLongArrowAltRight size={"50px"} color="black"/>
                <h1><Badge variant={'secondary'} border="dark">value</Badge></h1>
                <h1><Badge variant={'info'} border="dark">next</Badge></h1>
                <FaLongArrowAltRight size={"50px"} color="black"/>
                <h1><Badge variant={'secondary'} border="dark">value</Badge></h1>
                <h1><Badge variant={'info'} border="dark">next</Badge></h1>
                <FaLongArrowAltRight size={"50px"} color="black"/>
            </ButtonGroup>
        </React.Fragment>
    )

};

export default SSLExpSketch;