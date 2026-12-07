873

Mon Oct 04 2021 19:25:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  in react js how to access history in component  ?

import {
    useHistory
} from "react-router-dom";

function HomeButton() {
    let history = useHistory();

    function handleClick() {
        history.push("/home");
    }
    return ( < Button type = "button"
            onClick = {
                handleClick
            } > Go home < /Button>   ); }

