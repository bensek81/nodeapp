==============================
 next router push state  
==============================
Router.push({     pathname: '/about',     query: { name: 'Someone' } }) 
import { withRouter } from 'next/router'  class About extends React.Component {   // your Component implementation   // retrieve them like this   // this.props.router.query.name }  export default withRouter(About) 
Router.push with state in Next.js
  
==============================
3640 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
