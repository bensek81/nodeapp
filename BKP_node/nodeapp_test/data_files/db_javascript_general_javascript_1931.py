==============================
 import link react  
==============================
import { Link } from 'react-router-dom';
import React, { Component } from 'react'; import { render } from 'react-dom'; import { BrowserRouter, Route, Switch, Link } from 'react-router-dom'; import { Home } from 'wherever-you-put-it/home.component.jsx'; import { Something } from 'wherever-you-put-it/something.component.jsx'; import { SomethingElse } from 'wherever-you-put-it/something-else.component.jsx';  class App extends Component { 	render() {       return (       	<BrowserRouter>         	<Switch>         		<Route path="/">         			<Home />         		</Route>         		<Route path="/something">         			<Something />         		</Route>         		<Route path="/somethingelse">         			<SomethingElse />         		</Route>         	</Switch>         	<SomeComponentOrElement>         		<Link to="/">Home</Link>         		<Link to="/something">Something</Link>         		<Link to="/somethingelse">Something Else</Link>         	</SomeComponentOrElement>         </BrowserRouter>       )     } }  render(<App />, document.getElementById('app'));
import { Link } from 'react-router';
import React from 'react'; import { Link } from 'react-router';  class List extends React.Component {     render() {         return (             <div>                 <p>Please choose a repository from the list below.</p>                 <ul>                     <li><Link to="/react">React</Link></li>                 </ul>             </div>         );     } }  export default List;
let routes = (   <Fade>     <Switch>       {/* there will only ever be one child here */}       <Route />       <Route />     </Switch>   </Fade> );  let routes = (   <Fade>     {/* there will always be two children here,         one might render null though, making transitions         a bit more cumbersome to work out */}     <Route />     <Route />   </Fade> ); 
  
==============================
1931 at  Tue Oct 12 2021 13:29:24 GMT+0100 (GMT+01:00)
==============================
