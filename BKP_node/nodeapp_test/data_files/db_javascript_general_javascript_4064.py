==============================
 react parameter value from query string  
==============================
// As far as I know there are three methods you can do that. // Suppose an URL looks like this // http://www.google.com.au?token=123  // 1) use a third library called 'query-string'. import queryString from 'query-string'  const value=queryString.parse(this.props.location.search); const token=value.token; console.log('token',token)//123  // 2) Without library - Get a single query string const query = new URLSearchParams(this.props.location.search);  const token = query.get('token') console.log(token)//123  // 3) One liner - Get query string with '&' and without any library const getQueryParams = () => window.location.search.replace('?', '').split('&').reduce((r,e) => (r[e.split('=')[0]] = decodeURIComponent(e.split('=')[1]), r), {});
  
==============================
4064 at  Tue Oct 12 2021 13:33:02 GMT+0100 (GMT+01:00)
==============================
