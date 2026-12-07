==============================
 strapi login api  
==============================
import axios from 'axios';  const { data } = await axios.post('http://localhost:1337/auth/local', {   identifier: 'reader@strapi.io',   password: 'strapi', });  console.log(data);            Copied to clipboard!     
componentDidMount() {   const { match: {params: { provider }}, location: { search } } = this.props;   const requestURL = `http://localhost:1337/auth/${provider}/callback${search}`;    request(requestURL, { method: 'GET' })    .then((response) => {       auth.setToken(response.jwt, true);       auth.setUserInfo(response.user, true);       this.redirectUser('/');    }).catch(err => {       console.log(err.response.payload)       this.redirectUser('/auth/login');    }); }  redirectUser = (path) => {   this.props.history.push(path); }
  
==============================
4476 at  Tue Oct 12 2021 13:33:44 GMT+0100 (GMT+01:00)
==============================
