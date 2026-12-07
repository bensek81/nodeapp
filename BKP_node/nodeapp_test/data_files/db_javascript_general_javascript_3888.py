==============================
 programmatically redirect react router  
==============================
import { useHistory } from "react-router-dom";  function HomeButton() {   const history = useHistory();    function handleClick() {     history.push("/home");   }    return (     <button type="button" onClick={handleClick}>       Go home     </button>   ); }
import { Route } from 'react-router-dom'  const Button = () => (   <Route render={({ history}) => (     <button       type='button'       onClick={() => { history.push('/new-location') }}     >       Click Me!     </button>   )} /> )
import { useHistory } from "react-router-dom";  function HomeButton() {   let history = useHistory();    function handleClick() {     history.push("/home");   }    return (     <button type="button" onClick={handleClick}>       Go home     </button>   ); } 
  
==============================
3888 at  Tue Oct 12 2021 13:32:45 GMT+0100 (GMT+01:00)
==============================
