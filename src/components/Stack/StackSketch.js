import  React from 'react';
import { Badge } from "react-bootstrap";
import { motion } from 'framer-motion';

const StackSketch = (props) => {

    const colorContainer = [
        "Primary",
        "light",
        "Success",
        "Danger",
        "Warning",
        "Info",
        "dark",
    ];

    const stackVariants = {
        initial: {
            y: '-100vh'
        },
        animate: {
            y: 0,
            transition: {
                type: 'spring',
                duration: 1.5,
                ease: 'easeOut'
            }
        }
    }

    return (
        <React.Fragment>
            <motion.div variants={stackVariants} initial={"initial"} animate={"animate"} drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={1} className="col d-flex flex-wrap justify-content-around">
                <h1><Badge variant={colorContainer[Math.floor(Math.random() * 6)].toLowerCase()}
                           border="dark">{props.value}</Badge></h1>
            </motion.div>
        </React.Fragment>
    )

};

export default StackSketch;