==============================
 redirect react js  
==============================
window.location.href = "http://mywebsite.com/home.html";
import { Route, Redirect } from 'react-router'  <Route exact path="/" render={() => (   loggedIn ? (     <Redirect to="/dashboard"/>   ) : (     <PublicHomePage/>   ) )}/>
<Route exact path="/">   {loggedIn ? <Redirect to="/profile" /> : <HomePage />} </Route>
<Route exact path="/">   {loggedIn ? <Redirect to="/dashboard" /> : <PublicHomePage />} </Route>
<Route exact path="/">   {loggedIn ? <Redirect to="/dashboard" /> : <PublicHomePage />} </Route> 
state = { redirect: null }; render() {   if (this.state.redirect) {     return <Redirect to={this.state.redirect} />   }   return(   // Your Code goes here   ) } 
  
==============================
4132 at  Tue Oct 12 2021 13:33:09 GMT+0100 (GMT+01:00)
==============================
