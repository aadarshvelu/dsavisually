import React from "react";

import DirectedGraphImg from '../../assets/GraphExplanationImg/D.svg';
import UndirectedGraphImg from "../../assets/GraphExplanationImg/UD.svg";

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
            <p>Directed Graph : </p>
            <ul style={{paddingLeft: "60px"}}>
                <li><p>A directed graph is a graph in which all the edges are uni-directional i.e. the edges point in a
                    single direction.
                </p></li>
            </ul>
            <div className="d-flex flex-wrap justify-content-center">
                <img src={DirectedGraphImg} alt="" className={"img-thumbnail"}/>
            </div>
            <p>Undirected Graph : </p>
            <ul style={{paddingLeft: "60px"}}>
                <li><p> An undirected graph is a graph in which all the edges are bi-directional i.e. the edges do
                    not point in any specific direction.</p></li>
            </ul>
            <div className="d-flex flex-wrap justify-content-center">
                <img src={UndirectedGraphImg} alt="" className={"img-thumbnail"}/>
            </div>
            <br/>
            <p>There are alot of representations of graphs are available, But most popular representations are :</p>
            <div className="d-flex flex-wrap justify-content-center">
                <ul>
                    <li><p>Matrix Representation.</p></li>
                    <li><p>Adjacency List Representation.</p></li>
                </ul>
            </div>
            <br/>
            <p>Some Real World Applications : </p>
                <ul>
                <li><p>Graph theory is used to find shortest path in road or a network.</p></li>
                    <li><p>In Google Maps, various locations are represented as vertices or nodes and the roads are represented as edges and graph theory is used to find the shortest path between two nodes.</p></li>
                    <li><p>Graphs are used to define the flow of computation.</p></li>
                    <li><p>Graphs are used to represent networks of communication.</p></li>
                    <li><p>Graph transformation systems work on rule-based in-memory manipulation of graphs. Graph databases ensure transaction-safe, persistent storing and querying of graph structured data.</p></li>
                    <li><p>Graphs are used to represent data organization.</p></li>
                </ul>
            <hr/>
        </React.Fragment>
    )

};

export default explanation;