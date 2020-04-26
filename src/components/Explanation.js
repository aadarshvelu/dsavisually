import React from 'react';

import {Accordion, Card} from 'react-bootstrap';

/* Explanations */
import SLLExplanation from './LinkedList/SLLExp';
import DLLExplanation from './LinkedList/DLLExp';
import StackExplanation from './Stack/StackExp';
import QueueExplanation from './Queue/queueExp';
import BSTExplanation from './BinaryTree/BSTExp';
import BSortExplanation from "./Sorting/BSort/BSortExp";
import GraphExplanation from './Graphs/GraphsExp';
import HeapsExplanation from './Heaps/HeapsExp';

/* Explanation Sketches */
import SLLExpSketch from "./LinkedList/SSLExpSketch";
import DLLExpSketch from "./LinkedList/DLLExpSketch";
import StackExpSketch from "./Stack/StackExpSketch";
import QueueExpSketch from "./Queue/QueueExpSketch";
import BSTExpSketch from "./BinaryTree/BSTExpStekch";
// import GTExpSketch from "./Graphs/GraphExpSketch";

const Explanation = (props) => {

    let content;

    switch (props.type) {

        case 'SLL' :
            content = (
                <SLLExplanation/>
            );
            break;
        case "DLL" :
            content = (
                <DLLExplanation/>
            );
            break;
        case "stack" :
            content = (
                <StackExplanation/>
            );
            break;
        case "queue" :
            content = (
                <QueueExplanation/>
            );
            break;
        case "BST" :
            content = (
                <BSTExplanation/>
            );
            break;
        case "GT" :
            content = (
                <GraphExplanation/>
            );
            break;
        case "BSort" :
            content = (
               <BSortExplanation/>
            );
            break;
        case "heaps" :
            content = (
                <HeapsExplanation/>
            );
            break;
        default :
            break;
    }

    return (
        <Accordion className="py-3">
            <Card>
                <Accordion.Toggle as={Card.Header} eventKey="0">
                    <h5 style={{textAlign: "center"}}>What is {props.name} ?</h5>
                    <h1 style={{textAlign: "center", fontSize: '12px'}}>( tap to know )</h1>
                </Accordion.Toggle>
                <Accordion.Collapse eventKey="0">
                    <Card.Body>
                        {content}
                        <h3 style={{display: (props.isSketchAvailable) ? 'block' : 'none'}}>{props.name} may Look Like This : </h3>
                        <div className="row">
                            <div className="col" style={{display: (props.type === "SLL") ? 'block' : 'none'}}>
                                <SLLExpSketch/>
                            </div>
                            <div className="col" style={{display: (props.type === "DLL") ? 'block' : 'none'}}>
                                <DLLExpSketch/>
                            </div>
                            <div className="col" style={{display: (props.type === "stack") ? 'block' : 'none'}}>
                                <StackExpSketch/>
                            </div>
                        </div>
                        <div className="col" style={{display: (props.type === "queue") ? 'block' : 'none'}}>
                            <QueueExpSketch/>
                        </div>
                        <div className="col" style={{display: (props.type === "BST" || props.type === "heaps") ? 'block' : 'none'}}>
                            <BSTExpSketch/>
                        </div>
                        {/* <div className="col" style={{display: (props.type === "GT") ? 'block' : 'none'}}>
                            <GTExpSketch/>
                        </div> */}
                    </Card.Body>
                </Accordion.Collapse>
            </Card>
        </Accordion>
    );
};

export default Explanation;