import  React from 'react';
import { Badge } from "react-bootstrap";
import { motion } from 'framer-motion';

import colorContainer from '../colorContainer';

const StackSketch = (props) => {

    const stackVariants = {
        initial: {
            y: '-100vh'
        },
        animate: {
            y: 0,
            transition: {
                type: 'spring',
                duration: 1.5,
                ease: 'easeOut',
                when: "beforeChildren",
                staggerChildren: 0.3,
            }
        }
    }

    console.log(props, props.value, '##$$####')

    return (
        <React.Fragment>
            <motion.div className={"d-flex justify-content-around"} key={props.index} variants={stackVariants} initial={"initial"} animate={"animate"} drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={1}>
                <h1>
                    <Badge variant={colorContainer((props.value[0]).charCodeAt())} border="dark">{props.value}</Badge>
                </h1>
            </motion.div>
        </React.Fragment>
    )

};

export default StackSketch;