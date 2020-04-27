import React from 'react';
import Explanation from '../components/Explanation';
import SortSketch from '../components/Sorting/SelectionSort/SelectionSortSketch';

const SelectionSort = () => {
    return ( 
        <React.Fragment>
            <div className="container">
                <Explanation name={"SelectionSort"} type={"SelectionSort"} isSketchAvailable={false} />
                <SortSketch/>
            </div>
        </React.Fragment>
     );
}
 
export default SelectionSort;