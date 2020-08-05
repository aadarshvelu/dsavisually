import React from "react";

const explanation = () => {

    return (
        <React.Fragment>
            <p>Doubly linked list is a type of linked list in which each node apart from storing its data has two links.
                The first link points to the previous node in the list and the second link points to the next node in
                the list. The first node of the list has its previous link pointing to NULL similarly the last node of
                the list has its next node pointing to NULL.</p>
            <p>A Real World Example : </p>
            <ul>
                <li>
                    <p>Image viewer – Previous and next images are linked</p>
                </li>
                <li>
                    <p>Music Player – Songs in music player are linked to previous and next song.</p>
                </li>
            </ul>
        </React.Fragment>
    )

};

export default explanation;