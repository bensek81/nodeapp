==============================
 react get current route  
==============================
/*In the 5.1 release of react-router there is a hook called useLocation, which returns the current location object.  This might be useful any time you need to know the current URL.*/ import { useLocation } from 'react-router-dom';  const location = useLocation(); console.log(location.pathname);  
import {withRouter} from 'react-router-dom';  const SomeComponent = withRouter(props => <MyComponent {...props}/>);  class MyComponent extends React.Component {   SomeMethod () {     const {pathname} = this.props.location;   } }
/*For class based components*/ import { withRouter } from 'react-router-dom';  class SomeComponent extends Component {   render() {     console.log(this.props.location)     console.log(this.props.location.pathname)     console.log(this.props.location.match)     return <div>Something</div>   } }  export default withRouter(SomeComponent)
  
==============================
3976 at  Tue Oct 12 2021 13:32:53 GMT+0100 (GMT+01:00)
==============================
