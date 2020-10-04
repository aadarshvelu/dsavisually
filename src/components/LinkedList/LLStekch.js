import React from 'react';

import { Badge, Popover, OverlayTrigger } from 'react-bootstrap';
import {FaLongArrowAltRight} from 'react-icons/fa';
import {MdCompareArrows} from 'react-icons/md';
import { motion } from 'framer-motion';

const sketch = (props) => {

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
            x: '-50vw',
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
    
    const BadgeColor = colorContainer[Math.floor(Math.random() * 6)].toLowerCase()

    return (
        <React.Fragment>
            <motion.div variants={arrowVariants} initial="initial" animate="animate">
                {(props.index !== 0)
                    ? (props.type === "SLL") 
                    ? <FaLongArrowAltRight size={"50px"} className={"mx-3 mt-3"} color="black"/>
                    : <MdCompareArrows size={"50px"} className={"mx-3 mt-3"} color="black"/>
                    : null}
            </motion.div>
            <motion.div variants={listVariants} initial="initial" whileHover="hover" animate="animate">
                <OverlayTrigger
                  key={props.index}
                  placement={(props.index % 2 === 0) ? 'top' : 'bottom'}
                  overlay={
                    <Popover id={`popover-positioned`}>
                      <Popover.Title as="h3">{`Memory Address of ${props.value}`}</Popover.Title>
                      <Popover.Content className={"d-flex justify-content-center"}>
                        <strong>{props.object[props.index]}</strong>
                      </Popover.Content>
                    </Popover>
                  }
                >
                    <div className="form-inline LLSketch">
                      {(props.type === "DLL") 
                        ?  <h1><Badge style={{ border: '1px solid #2B2B52' }} variant={BadgeColor}>{(props.object[props.index-1] !== undefined) ? props.object[props.index-1] : 'Null'}</Badge></h1>
                        : null
                      } 
                      <h1><Badge style={{ border: '1px solid #2B2B52' }} variant={BadgeColor}>{props.value}</Badge></h1>
                      <h1><Badge style={{ border: '1px solid #2B2B52' }} variant={BadgeColor}>{(props.object[props.index+1] !== undefined) ? props.object[props.index+1] : 'Null'}</Badge></h1>
                    </div>
                </OverlayTrigger>
            </motion.div>
        </React.Fragment>
    );
};

export default sketch;