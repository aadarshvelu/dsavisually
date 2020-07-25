import React from 'react';

const explanation = () => {
    return ( 
        <React.Fragment>
            Selection Sort works by selecting the smallest (or largest, if you want to sort from big to small) element of the array and placing it at the head of the array. Then the process is repeated for the remainder of the array; the next largest element is selected and put into the next slot, and so on down the line.
        </React.Fragment>
     );
}
 
export default explanation;