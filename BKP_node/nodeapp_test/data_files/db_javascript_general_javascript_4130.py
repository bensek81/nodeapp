==============================
 redirect onclick react  
==============================
import React from 'react'; import { useHistory } from "react-router-dom";  function Home() {   const history = useHistory();      const handleRoute = () =>{      history.push("/about");   }      return (                                <Button             onClick={handleRoute}>               About           </Button>   ); } export default Home;
import { Route, Redirect } from 'react-router'  <Route exact path="/" render={() => (   loggedIn ? (     <Redirect to="/dashboard"/>   ) : (     <PublicHomePage/>   ) )}/>
import { useHistory } from 'react-router-dom';  function app() {   let history = useHistory();    const redirect = () => {     history.push('/your-path')   }    return (     <div>       <button onClick={redirect}>Redirect</button>     </div>   ) }
import { useHistory } from 'react-router-dom';  function app() {   let history = useHistory();    const redirect = () => {     history.push('/your-path')   }    return (     <div>       <button onClick={redirect}>Redirect</button>     </div>   ) } 
  
==============================
4130 at  Tue Oct 12 2021 13:33:09 GMT+0100 (GMT+01:00)
==============================
