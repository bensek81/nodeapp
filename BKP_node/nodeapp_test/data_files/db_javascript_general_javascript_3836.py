==============================
 passing data in react router history,push  
==============================
this.props.history.push({   pathname: '/template',   search: '?query=abc',   state: { detail: response.data } }) 
import { useHistory } from "react-router-dom";  const FirstPage = props => {     let history = useHistory();      const someEventHandler = event => {        history.push({            pathname: '/secondpage',            search: '?query=abc',            state: { detail: 'some_value' }        });     };  };  export default FirstPage;  
this.props.location.state.detail 
<Link to={{       pathname: '/template',       search: '?query=abc',       state: { detail: response.data }     }}> My Link </Link> 
<Link to={{  pathname: "/register",  state: data_you_need_to_pass }}> Register</Link>
  
==============================
3836 at  Tue Oct 12 2021 13:32:40 GMT+0100 (GMT+01:00)
==============================
