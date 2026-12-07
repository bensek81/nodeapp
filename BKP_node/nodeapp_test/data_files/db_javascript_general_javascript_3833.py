==============================
 pass header in axios  
==============================
const headers = {   'Content-Type': 'application/json',   'Authorization': 'JWT fefege...' }  axios.post(Helper.getUserAPI(), data, {     headers: headers   })   .then((response) => {     dispatch({       type: FOUND_USER,       data: response.data[0]     })   })   .catch((error) => {     dispatch({       type: ERROR_FINDING_USER     })   })
axios.post('url', {"body":data}, {     headers: {     'Content-Type': 'application/json'     }   } )
// Send a POST request axios({   method: 'post',   url: '/user/12345',   data: {     firstName: 'Fred',     lastName: 'Flintstone'   },   headers: {'Authorization': 'Bearer ...'} });
// Send a POST request axios({   method: 'post',   url: '/user/12345',   data: {     firstName: 'Fred',     lastName: 'Flintstone'   } });
let auth = ``; //auth key let url = ``; //api url  const axios = require(`axios`); axios({     method: 'get',     url: url,     headers: {         "Authorization": auth     }, }).then(function (res) {     console.log(res.data) });
  
==============================
3833 at  Tue Oct 12 2021 13:32:39 GMT+0100 (GMT+01:00)
==============================
