1909

Mon Oct 04 2021 19:28:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  select everything but an element in react  ?

import reactDom from "react-dom";
import history from "../history";
const Modal = () => {
        return reactDom.createPortal( < div onClick = {
                    () => history.push("/")
                }
                className = "ui dimmer modals visible active" > < div onClick = {
                    (e) => e.stopPropagation()
                }
                id = "myModal"
                className = "ui standard modal visible active" > < div className = "header" > Delte Streams < /div>         <div className="content">           Are you sure you want to delete this stream ?         </div > < div className = "actions" > < button className = "ui primary button" > Delete < /button>           <button className="ui button">Cancel</button > < /div>       </div > < /div>,     document.querySelector("#modal")   ); };  export default Modal;

