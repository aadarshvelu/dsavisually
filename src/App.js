/* Default Imports */
import React from 'react';
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom';

/* Pages */
import LinkedList from './pages/LinkedList';
import Stack from './pages/Stack';
import Queue from './pages/Queue';
import BinaryTree from './pages/BinaryTree';
import GraphTheory from "./pages/GraphTheory";

/* Components */
import Navbar from './components/Navbar';

function App() {
  return (
    <React.Fragment>
      <Router>
          <Navbar/>
        <Switch>
          <Route path="/" exact component={LinkedList}/>
          <Route path="/stack" component={Stack}/>
          <Route path="/queue" component={Queue}/>
          <Route path="/bst" component={BinaryTree}/>
          <Route path="/gt" component={GraphTheory}/>
        </Switch>
      </Router>
    </React.Fragment>
  );
}

export default App;
