/* Default Imports */
import React from 'react';
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom';

/* Pages */
import LinkedList from './pages/LinkedList';
import Stack from './pages/Stack';
import Queue from './pages/Queue';
import BinaryTree from './pages/BinaryTree';
import GraphTheory from "./pages/GraphTheory";
import Introduction from './pages/Introduction';
import BubbleSort from './pages/BubbleSort';
import Heaps from './pages/Heaps';

/* Components */
import Navbar from './components/Navbar';

function App() {
    return (
        <React.Fragment>
            <Router>
                <Navbar/>
                <Switch>
                    {/* <Route path="/" exact component={Introduction}/> */}
                    <Route path="/DsVisually/" exact component={LinkedList}/>
                    <Route path="/DsVisually/stack" component={Stack}/>
                    <Route path="/DsVisually/queue" component={Queue}/>
                    <Route path="/DsVisually/bst" component={BinaryTree}/>
                    <Route path="/DsVisually/gt" component={GraphTheory}/>
                    <Route path='/DsVisually/heaps' component={Heaps}/>
                    {/* <Route path='/bubbleSort' component={BubbleSort}/> */}
                </Switch>
      </Router>
    </React.Fragment>
  );
}

export default App;
