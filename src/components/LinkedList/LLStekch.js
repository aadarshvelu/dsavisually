import React from 'react';

import { Badge, Popover, OverlayTrigger } from 'react-bootstrap';
import {FaLongArrowAltRight} from 'react-icons/fa';
import {MdCompareArrows} from 'react-icons/md';
import { motion } from 'framer-motion';
import colorContainer from '../colorContainer';

const sketch = (props) => {

    const listVariants = {
        initial : {
            x: '-50vw',
        },
        hover: { scale: 1.1 },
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
            <motion.div className={`${props.type}-${props.index}`} variants={arrowVariants} initial="initial" animate="animate">
                {(props.index !== 0)
                    ? (props.type === "SLL") 
                    ? <FaLongArrowAltRight size={"50px"} className={"mx-3 mt-3"} color="black"/>
                    : <MdCompareArrows size={"50px"} className={"mx-3 mt-3"} color="black"/>
                    : null}
            </motion.div>
            <motion.div className={`${props.type}-${props.index}`} variants={listVariants} initial="initial" whileHover="hover" animate="animate">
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
                        ?  <h1 style={{ fontSize: '50px'}}><Badge style={{ borderRight: '0.3px solid black' }} variant={colorContainer((props.object[props.index][0]).charCodeAt())}>{(props.object[props.index-1] !== undefined) ? props.object[props.index-1] : 'Null'}</Badge></h1>
                        : null
                      } 
                      <h1 style={{ fontSize: '50px' }}><Badge style={{ borderRight: '0.3px solid black' }} variant={colorContainer((props.object[props.index][0]).charCodeAt())}>{props.value}</Badge></h1>
                      <h1 style={{ fontSize: '50px' }}><Badge variant={colorContainer((props.object[props.index][0]).charCodeAt())}>{(props.object[props.index+1] !== undefined) ? props.object[props.index+1] : 'Null'}</Badge></h1>
                    </div>
                </OverlayTrigger>
            </motion.div>
        </React.Fragment>
    );
};

export default sketch;