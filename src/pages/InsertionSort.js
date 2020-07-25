import React from 'react';
import Explanation from '../components/Explanation';
import SortSketch from '../components/Sorting/InsertionSort/InsertionSortSketch';

const InsertionSort = () => {
    return ( 
        <React.Fragment>
            <div className="container">
                <Explanation name={"Insertion Sort"} type={"insertSort"} isSketchAvailable={false} />
                <SortSketch/>
            </div>
        </React.Fragment>
     );
}
 
export default InsertionSort;