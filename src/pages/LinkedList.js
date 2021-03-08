import React from 'react';
import { motion } from 'framer-motion';

/* List Requirements */
import SSList from '../components/LinkedList/SSList'
import DLList from '../components/LinkedList/DLList'
import Explanation from '../components/Explanation';

/* Animations */
import animateExplanationVariant from '../components/Animations/ExplanationVariants';
import animateInputVariant from '../components/Animations/InputBoxVariants';
import animateNoteVariant from '../components/Animations/NoteSectionVariants';

const LinkedList = () => {
    return ( 
        <React.Fragment>
            <div className="container">
                <motion.div className="pt-3" variants={animateExplanationVariant}  initial="initial" whileHover="hover" animate="animate">
                    <Explanation name={"Linked-List"} type="SLL" isSketchAvailable={true}/>
                </motion.div>
                <motion.div className="d-flex flex-wrap justify-content-center pt-4" drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={1} variants={animateNoteVariant} initial="initial" whileHover="hover" animate="animate">
                    <div className="alert alert-danger" style={{ width: '550px' }}>Enter Values To Add Or Enter Index Of The Value To Remove From List, Hover To See The Memory Address Of The Element, The Below Visualization Visualized As In The Diagram In The Above Collapse.</div>
                </motion.div>
                <motion.div variants={animateInputVariant} initial="initial"  animate="animate">
                    <SSList />
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}>
                    <hr/>
                </motion.div>
                <motion.div className="pt-3" variants={animateExplanationVariant} initial="initial" whileHover="hover" animate="animate">
                    <Explanation name={"Doubly-Linked-List"} type={"DLL"} isSketchAvailable={true}/>
                </motion.div>
                <motion.div variants={animateInputVariant} style={{ marginBottom: '150px' }} initial="initial"  animate="animate">
                    <DLList />
                </motion.div>
            </div>
        </React.Fragment>
     );
}

export default LinkedList;