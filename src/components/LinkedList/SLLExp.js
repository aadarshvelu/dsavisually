import React from 'react';

const explanation = () => {

    return (
        <React.Fragment>
            <p>A linked list is a linear data structure, in which the elements are not stored at contiguous memory
                locations. The elements in a linked list are linked using pointers (or) address.</p>
            <ul>
                <li>
                    <p>The linked list is a dynamic data structure so it can grow and shrink at runtime by allocating
                        and deallocating memory.</p>
                </li>
                <li>
                    <p>Insertion and deletion of nodes are really easier.</p>
                </li>
                <li>
                    <p>No Memory Wastage.</p>
                </li>
                <p>A Real World Example : </p>
                <li>
                    <p>For Dynamic memory allocation, We use linked list of free blocks.</p>
                </li>
                <li>
                    <p>Maintaining directory of names.</p>
                </li>
            </ul>
        </React.Fragment>
    )

};

export default explanation;