==============================
 axios post urlencoded  
==============================
const axios = require('axios') const qs = require('querystring')  ...  const requestBody = {   name: 'Akexorcist',   age: '28',   position: 'Android Developer',   description: 'birthdate=25-12-1989&favourite=coding coding and coding&company=Nextzy Technologies&website=http://www.akexorcist.com/',   awesome: true }  const config = {   headers: {     'Content-Type': 'application/x-www-form-urlencoded'   } }  axios.post(url, qs.stringify(requestBody), config)   .then((result) => {     // Do somthing   })   .catch((err) => {     // Do somthing   })
  
==============================
535 at  Tue Oct 12 2021 13:26:56 GMT+0100 (GMT+01:00)
==============================
