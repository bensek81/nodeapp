==============================
 header in axios  
==============================
const headers = {   'Content-Type': 'application/json',   'Authorization': 'JWT fefege...' }  axios.post(Helper.getUserAPI(), data, {     headers: headers   })   .then((response) => {     dispatch({       type: FOUND_USER,       data: response.data[0]     })   })   .catch((error) => {     dispatch({       type: ERROR_FINDING_USER     })   })
axios.post('url', {"body":data}, {     headers: {     'Content-Type': 'application/json'     }   } )
const axios = require('axios');  // httpbin.org gives you the headers in the response // body `res.data`. // See: https://httpbin.org/#/HTTP_Methods/get_get const res = await axios.get('https://httpbin.org/get', {   headers: {     'Test-Header': 'test-value'   } });  res.data.headers['Test-Header']; // "test-value"
axios.post( 'https://example.com/postSomething',  { // this is the body  email: varEmail,   password: varPassword }, {   headers: {     Authorization: 'Bearer ' + varToken   } }) 
const username = '' const password = ''  const token = Buffer.from(`${username}:${password}`, 'utf8').toString('base64')  const url = 'https://...'  axios.post(url, {   headers: {     'Authorization': `Basic ${token}`   } }) 
// Send a POST request axios({   method: 'post',   url: '/user/12345',   data: {     firstName: 'Fred',     lastName: 'Flintstone'   } });
  
==============================
1494 at  Tue Oct 12 2021 13:28:40 GMT+0100 (GMT+01:00)
==============================
