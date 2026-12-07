==============================
 use history react router dom  
==============================
import { useHistory } from "react-router-dom";
const history = useHistory();
class Comp extends React.Component {   componentDidUpdate(prevProps) {     // will be true     const locationChanged =       this.props.location !== prevProps.location;      // INCORRECT, will *always* be false because history is mutable.     const locationChanged =       this.props.history.location !== prevProps.history.location;   } }  <Route component={Comp} />; 
{   key: 'ac3df4', // not with HashHistory!   pathname: '/somewhere',   search: '?some=search-string',   hash: '#howdy',   state: {     [userDefined]: true   } } 
  
==============================
4629 at  Tue Oct 12 2021 13:34:00 GMT+0100 (GMT+01:00)
==============================
