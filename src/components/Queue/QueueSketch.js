import React from 'react';
import {Badge} from 'react-bootstrap';
import {FaRegArrowAltCircleRight} from 'react-icons/fa';

const Sketch = (props) => {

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
            <h1 style={{paddingLeft: "18px"}}><Badge
                variant={colorContainer[Math.floor(Math.random() * 6)].toLowerCase()}>{props.value}</Badge></h1>
            <FaRegArrowAltCircleRight size="40px" style={{paddingTop: "20px", paddingLeft: "4px"}}/>
        </React.Fragment>
    )

};

export default Sketch;