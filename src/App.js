/* Default Imports */
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

/* Pages */
import LinkedList from './pages/LinkedList';
import Stack from './pages/Stack';
import Queue from './pages/Queue';
import BinaryTree from './pages/BinaryTree';
import GraphTheory from "./pages/GraphTheory";
import BubbleSort from './pages/BubbleSort';
import Heaps from './pages/Heaps';
import SelectionSort from './pages/SelectionSort';
import InsertionSort from './pages/InsertionSort';
import QuickSort from './pages/QuickSort';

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
                  <Route path='/heaps' component={Heaps}/>
                  <Route path='/bubbleSort' component={BubbleSort}/>
                  <Route path='/selectionSort' component={SelectionSort}/>
                  <Route path='/insertionSort' component={InsertionSort}/>
                  <Route path='/quickSort' component={QuickSort}/>
              </Switch>
            </Router>
           <div className="footer">
              <p className="cmpName">A Binatricx Product.</p>
              <p className="devNote">Developed And Maintained By <a href="https://master.d3n1hjixdwngm2.amplifyapp.com/" target="_blank" rel="noopener noreferrer" className="footerLink">AV</a></p>
           </div>
        </React.Fragment>
  );
}

export default App;