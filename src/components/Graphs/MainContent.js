import React from 'react';
import DirectedGraphImg from '../../assets/GraphExplanationImg/D.png';
import UndirectedGraphImg from "../../assets/GraphExplanationImg/UD.png";

const MainContents = () => {

    return (
        <React.Fragment>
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
            <hr/>
        </React.Fragment>
    )

};

export default MainContents;