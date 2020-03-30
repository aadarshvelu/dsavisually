import  React from 'react';
import { Badge } from "react-bootstrap";
import { FaRegArrowAltCircleUp } from 'react-icons/fa';

const StackMap = (props) => {

    const colorContainer = [
        "Primary",
        "Secondary",
        "Success",
        "Danger",
        "Warning",
        "Info"
    ];

    return(
        <React.Fragment>
            <div className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={colorContainer[Math.floor(Math.random() * 6)].toLowerCase()} border="dark" >{props.name}</Badge></h1>
            </div>
        </React.Fragment>
    )

}

export default StackMap;