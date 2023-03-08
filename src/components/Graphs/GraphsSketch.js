import React from 'react';

import { Alert } from "react-bootstrap";

import { motion } from 'framer-motion';

import RangeSlider from 'react-bootstrap-range-slider';

import Switch from 'react-ios-switch';

import GD1 from "../../assets/GraphPracImg/GD1.svg";

import BFS from "./BFS";

import DFS from "./DFS";

const Sketch = () => {

    const [executationSpeed, updateExecutationSpeed] = React.useState(100)

    const [isAutomaticExecutation, updateTransimission] = React.useState(true)

    const [disablePanelBoard, updatePanelBoardState] = React.useState(false)

    const getToolTip = (label) => {
        switch (parseInt(label)) {
            case 100: 
                return 'Delay 3sec'
            case 50:
                return 'Delay 4sec'
            case 0:
                return 'Delay 5sec'
            default:
                return 'Delay 3sec'
        }
    }
    
    return (
        <React.Fragment>
            <div className="sketch">
                <motion.div className="d-flex flex-wrap justify-content-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}>
                    <Alert variant='primary'>Let's Have Some Fun!</Alert>
                </motion.div>
            </div>
            <div className="visualization">
                <motion.div className="Imgs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}>
                    <div className="d-flex flex-wrap justify-content-center">
                        <img src={GD1} alt={""} className="img-thumbnail"/>
                    </div>
                </motion.div>
                <div>
                <div className="d-flex flex-wrap justify-content-center">
               <div className={"controls"} variant='dark'>
                    <div className="col-sm-12 col-lg-5 justify-content-sm-center align-self-center">
                         <div className="d-flex justify-content-lg-start justify-content-md-center justify-content-sm-center">
                             <p className="mr-3 pt-2">Auto</p>
                                 <motion.div whileHover={{ scale: 1.1 }} transiton={{ ease: 'back-out', duration: 1 }}>
                                    <Switch className={"mt-2"} disabled={disablePanelBoard} checked={isAutomaticExecutation} onChange={checked => updateTransimission(checked)} />
                                 </motion.div>
                             <p className="ml-3 pt-2">Manual</p>
                         </div>
                     </div>
                     <div className="col-sm-12 col-lg-7 d-flex align-items-center justify-content-start justify-content-md-center justify-content-sm-center">
                                <p className="mr-3 text-nowrap pt-2">Speed Of Execution : </p>
                                <motion.div whileHover={{ scale: 1.1 }} transiton={{ ease: 'back-out', duration: 1 }}>
                                    <RangeSlider disabled={isAutomaticExecutation || disablePanelBoard} value={executationSpeed} variant={'dark'} step={50} tooltipPlacement={'top'} tooltip={'auto'} tooltipLabel={label => getToolTip(label)} onChange={changeEvent => updateExecutationSpeed(changeEvent.target.value)} />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
                <motion.div initial={{ x: '-50vw' }} animate={{ x: 0 }} transition={{ duration: 1.8 }}  style={{ marginBottom: "70px" }}>
                    <BFS executationSpeed={executationSpeed} isAutomaticExecutation={isAutomaticExecutation} updatePanelBoardState={updatePanelBoardState} />
                </motion.div>
                <br/>
                {/* <motion.div initial={{ x: '50vw' }} animate={{ x: 0 }} transition={{ duration: 1.8 }}>
                    <DFS/>
                </motion.div> */}
            </div>
        </React.Fragment>
    )

};

export default Sketch;