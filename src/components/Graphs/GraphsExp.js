import React from "react";

const explanation = () => {

    return (
        <React.Fragment>
            <ul>
                <li><p>Graphs are used to solve real-life problems that involve representation of the problem space as a
                    network. Examples of networks include telephone networks, circuit networks, social networks (like
                    LinkedIn, Facebook etc.).</p></li>
                <li><p>A graph is a common data structure that consists of a finite set of nodes (or vertices) and a set
                    of edges connecting them.</p></li>
                <li><p>A pair (x,y) is referred to as an edge, which communicates that the x vertex connects to the y
                    vertex.</p></li>
            </ul>
            <p style={{paddingLeft: '35px'}}>Types of graphs:</p>
            <div className="d-flex flex-wrap justify-content-center">
                <ul>
                    <li><p>Undirected Graph</p></li>
                    <li><p>Directed Graph</p></li>
                </ul>
            </div>
        </React.Fragment>
    )

};

export default explanation;