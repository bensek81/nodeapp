==============================
 uselocation hook  
==============================
import { useHistory } from 'react-router-dom';  function Home() {   const history = useHistory();   return <button onClick={() => history.push('/profile')}>Profile</button>; }
import React from "react"; import ReactDOM from "react-dom"; import {   BrowserRouter as Router,   Switch,   useLocation } from "react-router-dom";  function usePageViews() {   let location = useLocation();   React.useEffect(() => {     ga.send(["pageview", location.pathname]);   }, [location]); }  function App() {   usePageViews();   return <Switch>...</Switch>; }  ReactDOM.render(   <Router>     <App />   </Router>,   node ); 
In react-router-dom version 6  useHistory() is replaced by useNavigate() ;  import {useNavigate} from 'react-router-dom'; const navigate = useNavigate(); navigate('/home')
  
==============================
4637 at  Tue Oct 12 2021 13:34:01 GMT+0100 (GMT+01:00)
==============================
