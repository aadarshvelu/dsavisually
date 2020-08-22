import React from 'react';
import {Badge} from 'react-bootstrap';
import { motion } from 'framer-motion';
import {FaLongArrowAltLeft} from "react-icons/fa/index";

const Sketch = (props) => {

    const colorContainer = [
        "Primary",
        "Success",
        "Danger",
        "Warning",
        "Info",
        "dark",
    ];

    const listVariants = {
        initial : {
            x: '50vw',
        },
        hover: { scale: 1.3 },
        animate : {
            x: 0,
            transition : {
                type: 'spring',
                duration: 1.5,
                ease: 'easeOut'
            }
        }
    }

    const arrowVariants = {
        initial : {
            opacity: 0
        },
        animate : {
            opacity: 1,
            transition : {
                duration: 1
            }
        }
    }

    return (
        <React.Fragment>
            <motion.div variants={arrowVariants} initial={"initial"} animate={"animate"}>
                {
                    (props.index !== 0)
                        ? <FaLongArrowAltLeft size={"50px"} color="black" style={{ marginLeft: '8px', marginTop: '15px' }} />
                        : null
                }
            </motion.div>
            <motion.div variants={listVariants} initial={"initial"} animate={"animate"} whileHover={"hover"}>
                <h1 style={{paddingLeft: "18px"}}><Badge
                    variant={colorContainer[Math.floor(Math.random() * 6)].toLowerCase()}>{props.value}</Badge></h1>
            </motion.div>
        </React.Fragment>
    )

};

export default Sketch;