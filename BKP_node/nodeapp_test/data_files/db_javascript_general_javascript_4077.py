==============================
 react router dom push  
==============================
import { useHistory } from "react-router-dom";  function HomeButton() {   let history = useHistory();    function handleClick() {     history.push("/home");   }    return (     <Button type="button" onClick={handleClick}>       Go home     </Button>   ); }
  
==============================
4077 at  Tue Oct 12 2021 13:33:03 GMT+0100 (GMT+01:00)
==============================
