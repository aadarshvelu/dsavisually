import React from 'react';

import Explanation from "../components/Explanation";
import GraphSketch from "../components/Graphs/GraphsSketch";
import animateExplanationVariant from "../components/Animations/ExplanationVariants";

import { motion } from 'framer-motion';

const GraphTheory = () => {

    return (
        <div className="container">
            <motion.div className="pt-3" variants={animateExplanationVariant}  initial="initial" whileHover="hover" animate="animate" style={{ marginTop: '20px' }}>
                <Explanation type="GT" name={"Graphs"} isSketchAvailable={false}/>
            </motion.div>
            <GraphSketch/>
        </div>
    );

};

export default GraphTheory;