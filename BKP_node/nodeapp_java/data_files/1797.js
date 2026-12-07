1797

Mon Oct 04 2021 19:27:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  react router dom push  ?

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

