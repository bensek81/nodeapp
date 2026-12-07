==============================
 react router url params  
==============================
import { Route, useParams } from "react-router-dom";  // Route with URL param of id <Route path="/:id" children={<Child />} />  // We can use the `useParams` hook here to access // the dynamic pieces of the URL. let { id } = useParams();
const Child = ({ match }) => (   <div>     <h3>ID: {match.params.id}</h3>   </div> )
<Link to={{   pathname: '/tylermcginnis',   state: {     fromNotifications: true   } }}>Tyler McGinnis</Link>
  
==============================
4079 at  Tue Oct 12 2021 13:33:03 GMT+0100 (GMT+01:00)
==============================
