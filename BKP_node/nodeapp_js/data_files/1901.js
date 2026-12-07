1901

Mon Oct 04 2021 19:28:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  scoll to top on each route react  ?

import {
    useEffect
} from "react";
import {
    useLocation
} from "react-router-dom";
export default function ScrollToTop() {
    const {
        pathname
    } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    return ( < Router > < ScrollToTop / > < App / > < /Router>   ); }

