==============================
 in react js how to access history in component  
==============================
import { useHistory } from "react-router-dom";  function HomeButton() {   let history = useHistory();    function handleClick() {     history.push("/home");   }    return (     <Button type="button" onClick={handleClick}>       Go home     </Button>   ); }
  
==============================
1940 at  Tue Oct 12 2021 13:29:25 GMT+0100 (GMT+01:00)
==============================
