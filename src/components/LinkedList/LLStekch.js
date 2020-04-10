import React from 'react';

import {Badge} from 'react-bootstrap';
import {FaLongArrowAltRight} from 'react-icons/fa';
import {MdCompareArrows} from 'react-icons/md';

const LLStekch = (props) => {

    const colorContainer = [
        "Primary",
        "Secondary",
        "Success",
        "Danger",
        "Warning",
        "Info"
    ];

    return (
        <React.Fragment>
            <h1><Badge variant={colorContainer[Math.floor(Math.random() * 6)].toLowerCase()}>{props.value}</Badge></h1>
            {(props.type === "SLL")
                ? <FaLongArrowAltRight size={"50px"} color="black"/>
                : <MdCompareArrows size={"50px"} color="black"/>}
        </React.Fragment>
    );
};

export default LLStekch;