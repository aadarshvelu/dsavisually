import React from 'react';
import Explanantion from '../components/Explanation';
import Sketch from '../components/Sorting/QuickSort/QuickSortSketch';

const QuickSort = () => {
    return ( 
        <React.Fragment>
            <div className="container">
                <Explanantion name={"Quick sort"} type={"quickSort"}/>
                <Sketch/>
            </div>
        </React.Fragment>
     );
}
 
export default QuickSort;